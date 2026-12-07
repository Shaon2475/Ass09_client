"use client";
import { useFetch } from "@/lib/api";
import DashHeader from "@/components/DashHeader";
import { Loader, StatCard } from "@/components/ui";

export default function StudentOverview() {
  const { data: s, loading } = useFetch("/student/stats");
  if (loading || !s) return <Loader />;
  return (
    <>
      <DashHeader text="Track your applications and find your next tutor." action={s.plan === "free" ? ["Upgrade to Pro", "/pricing"] : ["Browse tuitions", "/tuitions"]} />
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon="📚" label="Total applied tuitions" value={s.total} />
        <StatCard icon="✅" label="Accepted applications" value={s.accepted} tone="secondary" />
        <StatCard icon="⏳" label="Pending applications" value={s.pending} tone="accent" />
        <StatCard icon="⭐" label="Current plan" value={s.plan} tone="info" />
      </div>
    </>
  );
}
