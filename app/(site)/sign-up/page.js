"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { FaGoogle } from "react-icons/fa6";

export default function SignUp() {
  const [f, setF] = useState({ name: "", email: "", password: "", role: "student" });
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!f.name.trim()) return toast.error("Full name is required");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return toast.error("Enter a valid email address");
    if (f.password.length < 6) return toast.error("Password must be at least 6 characters");
    setBusy(true);
    const { error } = await authClient.signUp.email(f);
    setBusy(false);
    if (error) return toast.error(error.message || "Sign up failed");
    clearToken();
    toast.success("Account created!");
    router.push("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={submit} className="card bg-base-100 border border-base-300 shadow-lg card-body gap-4">
        <h1 className="text-2xl font-extrabold text-center">Create your account</h1>
        <input value={f.name} onChange={set("name")} placeholder="Full name" className="input input-bordered w-full" />
        <input value={f.email} onChange={set("email")} placeholder="Email" className="input input-bordered w-full" />
        <input type="password" value={f.password} onChange={set("password")} placeholder="Password (min 6 characters)" className="input input-bordered w-full" />
        <select value={f.role} onChange={set("role")} className="select select-bordered w-full">
          <option value="student">I am a Student</option>
          <option value="tutor">I am a Tutor</option>
        </select>
        <button disabled={busy} className="btn btn-primary">{busy ? "Creating..." : "Sign Up"}</button>
        <div className="divider text-xs my-0">or</div>
        <button type="button" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })} className="btn btn-outline"><FaGoogle /> Continue with Google</button>
        <p className="text-sm text-center">Already have an account? <Link href="/sign-in" className="link link-primary">Sign In</Link></p>
      </form>
    </div>
  );
}
