"use client";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function DashHeader({ text, action }) {
  const { data } = authClient.useSession();
  return (
    <div className="rounded-box bg-gradient-to-r from-primary to-secondary text-primary-content p-6 md:p-8 mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm opacity-80">Welcome back</p>
        <h1 className="text-2xl md:text-3xl font-bold">{data?.user?.name}</h1>
        <p className="opacity-90 mt-1">{text}</p>
      </div>
      {action && <Link href={action[1]} className="btn btn-accent">{action[0]}</Link>}
    </div>
  );
}
