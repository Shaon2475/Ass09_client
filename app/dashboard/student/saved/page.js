"use client";
import Link from "next/link";
import { useFetch } from "@/lib/api";
import TuitionCard from "@/components/TuitionCard";
import { authClient } from "@/lib/auth-client";
import { Loader, PageTitle } from "@/components/ui";

export default function Saved() {
  const { data, loading } = useFetch("/student/bookmarks");
  const { data: session } = authClient.useSession();
  const pro = session?.user?.plan === "pro";
  if (loading || !data) return <Loader />;
  return (
    <>
      <PageTitle>Saved Tuitions</PageTitle>
      <p className="-mt-3 mb-6 text-sm text-base-content/70">
        {pro ? `${data.length} saved (Pro: unlimited)` : <>{data.length} of 5 saved on the Free plan. <Link href="/pricing" className="link link-primary">Upgrade to Pro</Link> for unlimited.</>}
      </p>
      {!data.length ? (
        <div className="text-center py-16">
          <p className="text-base-content/70 mb-4">You have not saved any tuitions yet.</p>
          <Link href="/tuitions" className="btn btn-primary">Browse Tuitions</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">{data.map((t) => <TuitionCard key={t._id} t={t} />)}</div>
      )}
    </>
  );
}
