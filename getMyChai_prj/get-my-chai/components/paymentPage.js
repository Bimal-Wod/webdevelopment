"use client"

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Bounce } from "react-toastify";
import { useRouter } from "next/navigation";
import { fetchuser, fetchpayments } from "@/action/useraction";

const PaymentPage = ({ username }) => {
  const [paymentform, setPaymentform] = useState({
    name: "",
    message: "",
    amount: "",
  });
  const [currentUser, setcurrentUser] = useState({});
  const [payments, setPayments] = useState([]);
  const [payLoading, setPayLoading] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    getData();
  }, [username]);

  useEffect(() => {
    if (searchParams.get("paymentdone") === "true") {
      toast("Thanks for your donation!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      router.push(`/${username}`);
    }
  }, [searchParams, router, username]);

  const handleChange = (e) => {
    setPaymentform({ ...paymentform, [e.target.name]: e.target.value });
  };

  const getData = async () => {
    const u = await fetchuser(username);
    setcurrentUser(u || {});
    const dbpayments = await fetchpayments(username);
    setPayments(dbpayments || []);
  };

  const pay = async (amountPaisa) => {
    const rupees = amountPaisa / 100;
    if (amountPaisa < 1000) {
      toast.error("Minimum amount is Rs 10 (NPR)");
      return;
    }
    setPayLoading(true);
    try {
      const res = await fetch("/api/khalti/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: rupees,
          purchase_order_name: "Get Me A Chai – Support",
          to_username: username,
          name: paymentform.name,
          message: paymentform.message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.detail || data?.error || "Payment initiation failed");
      }
      if (data?.payment_url) {
        window.location.href = data.payment_url;
        return;
      }
      toast.error("Could not start payment. Please try again.");
    } catch (err) {
      toast.error(err?.message || "Payment initiation failed");
    } finally {
      setPayLoading(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="relative py-28 pb-10 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            className="w-full h-full object-cover"
            src={currentUser?.coverpic || "man.gif"}
            alt="Background"
          />
        </div>

        <div className="w-[80%] mx-auto">
          <img
            className="" width={130} src={currentUser?.profilepic || "man.gif"} alt="Profile"
          />
        </div>

        <div className="mx-auto w-[80%]">
          <h1 className="font-bold text-3xl my-5">{currentUser?.name || username}</h1>
          <p className="text-slate-400 w-1/2">I am full stack developer and Making Projects…</p>
        </div>

        <div className="font-bold text-lg">@{username}</div>
        <div className="text-slate-400">Lets help {username} get a chai!</div>
        <div className="text-slate-400">
          {payments.length} Payments . Rs {payments.reduce((a, b) => a + b.amount, 0)} raised
        </div>

        <div className="payment flex gap-3 w-[80%] mt-11 flex-col md:flex-row">
          <div className="supporters w-full md:w-1/2 bg-slate-900 rounded-lg text-white px-2 md:p-10">
            <h2 className="text-2xl font-bold my-5">Top 10 Supporters</h2>
            <ul className="mx-5 text-lg">
              {payments.length === 0 && <li>No payments yet</li>}
              {payments.map((p, i) => (
                <li key={i} className="my-4 flex gap-2 items-center">
                  <img width={33} src="avatar.gif" alt="user avatar" />
                  <span>
                    {p.name} donated <span className="font-bold">Rs {p.amount}</span>{" "}
                    with a message &quot;{p.message}&quot;
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="makePayment w-full md:w-1/2 bg-slate-900 rounded-lg text-white px-2 md:p-10">
            <h2 className="text-2xl font-bold my-5">Pay with Khalti</h2>
            <div className="flex gap-2 flex-col">
              <input
                onChange={handleChange}
                value={paymentform.name}
                name="name"
                type="text"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Name"
              />
              <input
                onChange={handleChange}
                value={paymentform.message}
                name="message"
                type="text"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Message"
              />
              <input
                onChange={handleChange}
                value={paymentform.amount}
                name="amount"
                type="text"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Amount (Rs NPR)"
              />

              <button
                onClick={() =>
                  pay(Number.parseInt(paymentform.amount || "0", 10) * 100)
                }
                type="button"
                className="text-white bg-gradient-to-br from-purple-900 to-blue-900 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 disabled:bg-slate-600 disabled:from-purple-100"
                disabled={
                  paymentform.name?.length < 3 ||
                  paymentform.message?.length < 4 ||
                  paymentform.amount?.length < 1 ||
                  payLoading
                }
              >
                {payLoading ? "Redirecting to Khalti…" : "Pay with Khalti"}
              </button>
            </div>
            <div className="flex flex-col md:flex-row gap-2 mt-5">
              <button
                className="bg-slate-800 p-3 rounded-lg"
                onClick={() => pay(1000)}
                disabled={payLoading}
              >
                Pay Rs 10
              </button>
              <button
                className="bg-slate-800 p-3 rounded-lg"
                onClick={() => pay(2000)}
                disabled={payLoading}
              >
                Pay Rs 20
              </button>
              <button
                className="bg-slate-800 p-3 rounded-lg"
                onClick={() => pay(3000)}
                disabled={payLoading}
              >
                Pay Rs 30
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
