"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Loader } from "@/components/ui";

export default function DashboardHome() {
  const { data } = authClient.useSession();
  const router = useRouter();
  useEffect(() => { if (data?.user) router.replace(`/dashboard/${data.user.role}`); }, [data, router]);
  return <Loader />;
}
