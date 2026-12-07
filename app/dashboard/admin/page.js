"use client";
import { useFetch } from "@/lib/api";
import DashHeader from "@/components/DashHeader";
import { Loader, StatCard } from "@/components/ui";

export default function AdminOverview() {
  const { data: s, loading } = useFetch("/admin/stats");
  if (loading || !s) return <Loader />;
  return (
    <>
      <DashHeader text={`${s.pending} tuition${s.pending === 1 ? "" : "s"} waiting for your review.`} action={["Review tuitions", "/dashboard/admin/tuitions"]} />
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard icon="👥" label="Total users" value={s.totalUsers} />
        <StatCard icon="🎓" label="Total tutors" value={s.tutors} tone="secondary" />
        <StatCard icon="⏳" label="Pending tuitions" value={s.pending} tone="accent" />
        <StatCard icon="✅" label="Approved tuitions" value={s.approved} tone="info" />
        <StatCard icon="💰" label="Total Stripe revenue" value={`$${s.revenue}`} tone="secondary" />
      </div>
    </>
  );
}
