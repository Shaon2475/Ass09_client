"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";

const plans = [
  { name: "Free", price: "$0", note: "Start for free", feats: ["Browse and apply to tuitions", "Tutors can post up to 2 tuitions", "Basic dashboard"] },
  { name: "Pro Student", price: "$10", role: "student", note: "per month", feats: ["Priority booking: tutors see you first", "Pro badge on your profile", "Cancel anytime in the billing portal"] },
  { name: "Pro Tutor", price: "$15", role: "tutor", hot: true, note: "per month", feats: ["Unlimited tuition posts", "Verified badge on every listing", "Cancel anytime in the billing portal"] },
];

export default function Pricing() {
  const { data } = authClient.useSession();
  const user = data?.user;
  const router = useRouter();
  const [busy, setBusy] = useState("");

  const buy = async (role) => {
    if (!user) return router.push("/sign-in");
    if (user.role !== role) return toast.error(`This plan is for ${role}s only`);
    if (user.plan === "pro") {
      try { const { url } = await api("/billing-portal", { method: "POST" }); window.location.href = url; }
      catch (e) { toast.error(e.message); }
      return;
    }
    try {
      setBusy(role);
      const { url } = await api("/checkout", { method: "POST" });
      window.location.href = url;
    } catch (e) {
      toast.error(e.message);
      setBusy("");
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {plans.map((p) => (
        <div key={p.name} className={`card bg-base-100 border h-full ${p.hot ? "border-primary shadow-xl" : "border-base-300 shadow-sm"}`}>
          <div className="card-body">
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="text-4xl font-extrabold text-primary">{p.price}<span className="text-sm font-normal text-base-content/60"> {p.note}</span></p>
            <ul className="space-y-2 my-4 flex-1">
              {p.feats.map((x) => <li key={x} className="flex gap-2"><span className="text-success">✓</span>{x}</li>)}
            </ul>
            {p.role
              ? <button onClick={() => buy(p.role)} disabled={busy === p.role} className="btn btn-primary">{user?.plan === "pro" && user.role === p.role ? "Manage subscription" : "Subscribe with Stripe"}</button>
              : <Link href="/sign-up" className="btn btn-outline btn-primary">Get Started</Link>}
          </div>
        </div>
      ))}
    </div>
  );
}
