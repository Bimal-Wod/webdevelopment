"use server"

import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/User"

const KHALTI_BASE = process.env.KHALTI_USE_SANDBOX === "true"
  ? "https://dev.khalti.com/api/v2"
  : "https://khalti.com/api/v2"

export const initiate = async (amountPaisa, to_username, paymentform) => {
  await connectDb()

  const recipientUser = await User.findOne({ username: to_username })
  if (!recipientUser) {
    throw new Error("Recipient user not found")
  }

  const rawSecret = process.env.KHALTI_SECRET_KEY;
  const secret = String(rawSecret).replace(/^["'\s]+|["'\s]+$/g, "").trim()
  if (!secret) {
    throw new Error("Khalti secret key not set. Add it in Dashboard (Khalti Secret) or set KHALTI_SECRET_KEY in .env.local. Use sandbox key from test-admin.khalti.com when KHALTI_USE_SANDBOX=true.")
  }

  const baseUrl = (process.env.NEXT_PUBLIC_URL || process.env.NEXTAUTH_URL || "http://localhost:3000").replace(/\/$/, "")
  const purchaseOrderId = `gmac_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`

  const amountPaisaInt = Number.parseInt(amountPaisa, 10)
  if (isNaN(amountPaisaInt) || amountPaisaInt < 1000) {
    throw new Error("Amount must be at least Rs 10 (1000 paisa)")
  }
  const payload = {
    return_url: `${baseUrl}/payment/success`,
    website_url: baseUrl,
    amount: amountPaisaInt,
    purchase_order_id: purchaseOrderId,
    purchase_order_name: "Get Me A Chai – Support",
    customer_info: {
      name: paymentform.name || "Customer",
      email: paymentform.email || "",
      phone: paymentform.phone || "",
    },
  }

  const res = await fetch(`${KHALTI_BASE}/epayment/initiate/`, {
    method: "POST",
    headers: {
      Authorization: `Key ${secret}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    console.error("Khalti initiate error:", data)
    throw new Error(data.detail || data.amount?.[0] || "Khalti payment initiation failed")
  }

  const { pidx, payment_url } = data
  if (!pidx || !payment_url) {
    throw new Error("Invalid response from Khalti")
  }

  await Payment.create({
    oid: pidx,
    amount: amountPaisaInt / 100,
    to_user: to_username,
    name: paymentform.name,
    message: paymentform.message || "",
  })

  return { id: pidx, payment_url, pidx }
}

export const fetchuser = async (username) => {
  await connectDb()
  const u = await User.findOne({ username })
  if (!u) return null
  return u.toObject({ flattenObjectIds: true })
}

export const fetchpayments = async (username) => {
  await connectDb()
  const p = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(10).lean()
  return p
}

export const updateProfile = async (data, oldusername) => {
  await connectDb()
  const ndata = Object.fromEntries(data)

  if (oldusername !== ndata.username) {
    const u = await User.findOne({ username: ndata.username })
    if (u) return { error: "Username already exists" }
    await User.updateOne({ email: ndata.email }, ndata)
    await Payment.updateMany({ to_user: oldusername }, { to_user: ndata.username })
  } else {
    await User.updateOne({ email: ndata.email }, ndata)
  }
}
