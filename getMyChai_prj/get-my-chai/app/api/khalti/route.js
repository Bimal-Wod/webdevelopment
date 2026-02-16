import { NextResponse } from "next/server";
import Payment from "@/models/Payment";
import User from "@/models/User";
import connectDb from "@/db/connectDb";

const KHALTI_BASE =
  process.env.KHALTI_USE_SANDBOX === "true"
    ? "https://dev.khalti.com/api/v2"
    : "https://a.khalti.com/api/v2";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const pidx = searchParams.get("pidx");
  const format = searchParams.get("format");
  const baseUrl = (process.env.NEXT_PUBLIC_URL || process.env.NEXTAUTH_URL || "").replace(/\/$/, "");

  if (!pidx) {
    if (format === "json") {
      return NextResponse.json({ status: "failed", error: "Missing pidx" }, { status: 400 });
    }
    return NextResponse.redirect(`${baseUrl || "/"}?paymentfailed=1`);
  }

  await connectDb();
  const payment = await Payment.findOne({ oid: pidx }).lean();
  let secret = "";
  if (payment?.to_user) {
    const user = await User.findOne({ username: payment.to_user }).lean();
    const raw = user?.khaltisecret || process.env.KHALTI_SECRET_KEY || process.env.KHALTI_SECRET || "";
    secret = String(raw).replace(/^["'\s]+|["'\s]+$/g, "").trim();
  } else {
    const raw = process.env.KHALTI_SECRET_KEY || process.env.KHALTI_SECRET || "";
    secret = String(raw).replace(/^["'\s]+|["'\s]+$/g, "").trim();
  }
  if (!secret) {
    if (format === "json") {
      return NextResponse.json({ status: "failed", error: "Missing Khalti secret" }, { status: 500 });
    }
    return NextResponse.redirect(`${baseUrl || "/"}?paymentfailed=1`);
  }

  const lookupRes = await fetch(`${KHALTI_BASE}/epayment/lookup/`, {
    method: "POST",
    headers: {
      Authorization: `Key ${secret}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ pidx }),
  });

  const lookup = await lookupRes.json().catch(() => ({}));

  if (lookup.status === "Completed") {
    const updated = await Payment.findOneAndUpdate(
      { oid: pidx },
      { done: true },
      { new: true }
    );
    if (updated) {
      if (format === "json") {
        return NextResponse.json({ status: "completed", to_user: updated.to_user, amount: updated.amount });
      }
      return NextResponse.redirect(
        `${baseUrl}/${updated.to_user}?paymentdone=true`
      );
    }
  }

  if (format === "json") {
    return NextResponse.json({ status: "failed", error: lookup?.detail || "Payment not completed" }, { status: 400 });
  }
  return NextResponse.redirect(`${baseUrl || "/"}?paymentfailed=1`);
}
