"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Loader } from "@/components/ui";

export default function Success() {
  const { refetch } = authClient.useSession();
  const [state, setState] = useState("checking");

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("session_id");
    api(`/payments/verify?session_id=${id}`)
      .then((r) => { setState(r.paid ? "paid" : "failed"); refetch(); })
      .catch(() => setState("failed"));
  }, []);

  if (state === "checking") return <Loader />;
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <p className="text-6xl">{state === "paid" ? "🎉" : "⚠️"}</p>
      <h1 className="text-3xl font-extrabold mt-4">{state === "paid" ? "Payment successful" : "Payment not confirmed"}</h1>
      <p className="mt-2 text-base-content/70">{state === "paid" ? "Your account is now on the Pro plan." : "We could not confirm your payment. Contact support if you were charged."}</p>
      <Link href="/dashboard" className="btn btn-primary mt-6">Go to Dashboard</Link>
    </div>
  );
}
