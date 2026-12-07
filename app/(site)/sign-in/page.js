"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { FaGoogle } from "react-icons/fa6";

export default function SignIn() {
  const [f, setF] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return toast.error("Enter a valid email address");
    if (!f.password) return toast.error("Password is required");
    setBusy(true);
    const { error } = await authClient.signIn.email(f);
    setBusy(false);
    if (error) return toast.error(error.message || "Invalid email or password");
    clearToken();
    toast.success("Welcome back!");
    router.push("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={submit} className="card bg-base-100 border border-base-300 shadow-lg card-body gap-4">
        <h1 className="text-2xl font-extrabold text-center">Sign in to MentorLagbe</h1>
        <input value={f.email} onChange={set("email")} placeholder="Email" className="input input-bordered w-full" />
        <input type="password" value={f.password} onChange={set("password")} placeholder="Password" className="input input-bordered w-full" />
        <button disabled={busy} className="btn btn-primary">{busy ? "Signing in..." : "Sign In"}</button>
        <div className="divider text-xs my-0">or</div>
        <button type="button" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })} className="btn btn-outline"><FaGoogle /> Continue with Google</button>
        <p className="text-sm text-center">New here? <Link href="/sign-up" className="link link-primary">Create an account</Link></p>
      </form>
    </div>
  );
}
