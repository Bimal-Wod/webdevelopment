import { NextResponse } from "next/server";
import Payment from "@/models/Payment";
import User from "@/models/User";
import connectDb from "@/db/connectDb";

const KHALTI_BASE = process.env.KHALTI_USE_SANDBOX === "true"
  ? "https://dev.khalti.com/api/v2"
  : "https://a.khalti.com/api/v2";

function looksLikePublicKey(key) {
  return /public/i.test(key) || /^pk_/.test(key) || /public_key/i.test(key);
}

export async function POST(req) {
  try {
    const {
      amount, // in rupees from client
      purchase_order_id,
      purchase_order_name,
      to_username,
      name,
      message,
      email = "",
      phone = "",
    } = await req.json();

    const rupees = Number(amount);
    if (!Number.isFinite(rupees) || rupees <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const baseUrl = (process.env.NEXT_PUBLIC_URL || process.env.NEXTAUTH_URL || "http://localhost:3000").replace(/\/$/, "");

    await connectDb();

    // Resolve secret: prefer user-specific, else env secret
    let secret = "";
    let secretSource = "env";
    if (to_username) {
      const user = await User.findOne({ username: to_username }).lean();
      const raw = process.env.KHALTI_SECRET_KEY;
      secret = String(raw).replace(/^["'\s]+|["'\s]+$/g, "").trim();
      // secretSource intentionally left as 'env' since we're using env fallback here
    } else {
      const raw = process.env.KHALTI_SECRET_KEY || process.env.KHALTI_SECRET || "";
      secret = String(raw).replace(/^["'\s]+|["'\s]+$/g, "").trim();
    }

    if (!secret) {
      return NextResponse.json({ error: "Khalti secret key not configured" }, { status: 500 });
    }

    if (looksLikePublicKey(secret)) {
      console.error("Khalti secret appears to be a PUBLIC key; refusing to use it.", { secretSource });
      return NextResponse.json({ error: "Khalti secret key is invalid (looks like a public key). Use your SECRET key from the dashboard." }, { status: 500 });
    }

    const amountPaisa = Math.round(rupees * 100);
    const oid = purchase_order_id || `gmac_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

    const response = await fetch(`${KHALTI_BASE}/epayment/initiate/`, {
      method: "POST",
      headers: {
        Authorization: `Key ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        return_url: `${baseUrl}/payment/success`,
        website_url: baseUrl,
        amount: amountPaisa,
        purchase_order_id: oid,
        purchase_order_name: purchase_order_name || "Get Me A Chai – Support",
        customer_info: {
          name: name || "Customer",
          email,
          phone,
        },
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const msg = data?.detail || data?.error || data?.amount?.[0] || data?.website_url?.[0] || data?.purchase_order_id?.[0] || "Khalti initiation failed";
      console.error("Khalti initiate 4xx:", {
        base: KHALTI_BASE,
        secretSource,
        request: { website_url: baseUrl, return_url: `${baseUrl}/payment/success`, amount: amountPaisa, purchase_order_id: oid },
        response: data,
      });
      return NextResponse.json({ ...data, error: msg }, { status: 400 });
    }

    const { pidx, payment_url } = data || {};

    // Persist a pending payment to reconcile on callback
    if (pidx && to_username) {
      try {
        await Payment.create({
          oid: pidx,
          amount: rupees, // store rupees for UI consistency
          to_user: to_username,
          name: name || "Customer",
          message: message || "",
        });
      } catch (e) {
        // Do not fail the flow if persistence has issues; return payment_url
        console.error("Payment persistence error:", e);
      }
    }

    return NextResponse.json({ ...data, pidx, payment_url });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}