import React from 'react'
import PaymentPage from '@/components/paymentPage'
import { notFound } from "next/navigation"
import connectDb from '@/db/connectDb'
import User from '@/models/User'
const Username = async ({ params }) => {
  const { username } = await params

  await connectDb()
  const u = await User.findOne({ username })
  if (!u) {
    notFound()
  }

  return (
    <>
      <PaymentPage username={username} />
    </>
  )
}

export default Username

export async function generateMetadata({ params }) {
  const { username } = await params
  return {
    title: `Support ${username} - Get Me A Chai`,
  }
}