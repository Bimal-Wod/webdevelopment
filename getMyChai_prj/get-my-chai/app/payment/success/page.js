"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function KhaltiSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("");
  const [toUser, setToUser] = useState("");

  useEffect(() => {
    const pidx = searchParams.get("pidx");
    if (!pidx) {
      setStatus("error");
      setMessage("Missing payment reference (pidx).");
      return;
    }

    let cancelled = false;
    async function verify() {
      try {
        const res = await fetch(`/api/khalti?pidx=${encodeURIComponent(pidx)}&format=json`, {
          method: "GET",
          headers: { "Accept": "application/json" },
        });
        const data = await res.json();
        if (cancelled) return;
        if (res.ok && data?.status === "completed") {
          setStatus("success");
          setToUser(data?.to_user || "");
        } else {
          setStatus("error");
          setMessage(data?.error || "Payment not completed");
        }
      } catch (e) {
        if (cancelled) return;
        setStatus("error");
        setMessage("Could not verify payment.");
      }
    }
    verify();
    return () => { cancelled = true; };
  }, [searchParams]);

  if (status === "verifying") {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-semibold mb-2">Verifying your payment…</h1>
        <p className="text-gray-600">Please wait a moment.</p>
      </main>
    );
  }

  if (status === "success") {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold text-green-600 mb-2">Payment Successful</h1>
        <p className="text-gray-700 mb-6">Thank you! Your payment has been verified.</p>
        {toUser ? (
          <a href={`/${toUser}`} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Go to Creator Page</a>
        ) : (
          <a href="/" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Go Home</a>
        )}
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-red-600 mb-2">Payment Failed</h1>
      <p className="text-gray-700 mb-6">{message || "We couldn't verify your payment."}</p>
      <button onClick={() => router.back()} className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900">Go Back</button>
    </main>
  );
}