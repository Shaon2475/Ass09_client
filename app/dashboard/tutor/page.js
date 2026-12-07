"use client";
import { useFetch } from "@/lib/api";
import DashHeader from "@/components/DashHeader";
import { Loader, StatCard } from "@/components/ui";

export default function TutorOverview() {
  const { data: s, loading } = useFetch("/tutor/stats");
  if (loading || !s) return <Loader />;
  return (
    <>
      <DashHeader text={s.plan === "free" ? "You are on the Free plan: up to 2 tuition posts." : "Pro plan active: unlimited posts and a verified badge."} action={["Post a tuition", "/dashboard/tutor/post-tuition"]} />
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon="📝" label="Total tuitions posted" value={s.total} />
        <StatCard icon="🟢" label="Active and approved" value={s.active} tone="secondary" />
        <StatCard icon="👥" label="Applicants received" value={s.applicants} tone="accent" />
        <StatCard icon="⭐" label="Current plan" value={s.plan} tone="info" />
      </div>
    </>
  );
}
