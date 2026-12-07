"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { api, useFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Loader } from "@/components/ui";
import ReviewBox from "@/components/ReviewBox";

export default function Details() {
  const { id } = useParams();
  const { data, loading, reload } = useFetch(`/tuitions/${id}`, false);
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ studentPhone: "", preferredSchedule: "", studentNote: "" });
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);

  // student extras: has the student applied? is it bookmarked?
  useEffect(() => {
    if (user?.role !== "student") return;
    api("/student/applications").then((l) => { setApplied(l.some((a) => a.tuitionId === id)); }).catch(() => {});
    api("/student/bookmarks").then((l) => setSaved(l.some((t) => t._id === id))).catch(() => {});
  }, [user?.role, id]);

  if (loading) return <Loader />;
  if (!data) return <p className="text-center py-24">Tuition not found.</p>;
  const { tuition: t, tutor } = data;
  const reviews = t.reviews || [];
  const avg = reviews.length ? (reviews.reduce((n, r) => n + r.rating, 0) / reviews.length).toFixed(1) : null;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const apply = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/applications", { method: "POST", body: { ...f, tuitionId: t._id } });
      toast.success("Application sent!");
      setApplied(true);
      setOpen(false);
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  };
  const toggleSave = async () => {
    try { const r = await api(`/bookmarks/${id}`, { method: "POST" }); setSaved(r.saved); toast.success(r.saved ? "Saved to your list" : "Removed from saved"); }
    catch (err) { toast.error(err.message); if (/Upgrade to Pro/.test(err.message)) setTimeout(() => window.location.assign("/pricing"), 1800); }
  };
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <img src={t.bannerImage} alt={t.title} className="w-full h-72 md:h-96 object-cover rounded-box" />
        <div className="flex gap-2 mt-6 flex-wrap items-center">
          <span className="badge badge-primary badge-soft">{t.subject}</span>
          <span className="badge badge-secondary badge-soft">{t.mode}</span>
          <span className="badge badge-accent badge-soft">{t.classLevel}</span>
          {avg && <span className="badge badge-warning badge-soft">★ {avg} ({reviews.length})</span>}
        </div>
        <h1 className="text-3xl font-extrabold mt-3">{t.title}</h1>
        <p className="mt-4 leading-relaxed text-base-content/80">{t.description}</p>

        <ReviewBox tuitionId={id} reviews={reviews} onChange={reload} />
      </div>

      <div className="space-y-6">
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body">
            <p className="text-3xl font-extrabold text-primary">৳{t.monthlyFee}<span className="text-sm font-normal text-base-content/60"> /month</span></p>
            <ul className="text-sm space-y-2">
              <li><b>Schedule:</b> {t.daysPerWeek} days per week</li>
              <li><b>Location:</b> {t.location} ({t.mode})</li>
            </ul>
            {user?.role === "student" && (
              <>
                <button onClick={() => setOpen(true)} disabled={applied} className="btn btn-primary mt-3">{applied ? "Already applied" : "Apply for Tuition"}</button>
                <button onClick={toggleSave} className="btn btn-outline btn-primary">{saved ? "♥ Saved" : "♡ Save for later"}</button>
              </>
            )}
            {user && user.role !== "student" && (<><button disabled className="btn btn-primary mt-3">Apply for Tuition</button><p className="text-sm text-warning">Only students can apply for tuitions.</p></>)}
            {!user && <Link href="/sign-in" className="btn btn-primary mt-3">Sign in as a student to apply</Link>}
          </div>
        </div>
        <div className="card bg-base-200">
          <div className="card-body flex-row items-center gap-4">
            <img src={tutor?.image || `https://i.pravatar.cc/100?u=${t.tutorEmail}`} alt="" className="w-16 h-16 rounded-full object-cover" />
            <div>
              <p className="font-bold">{t.tutorName} {tutor?.plan === "pro" && <span className="badge badge-success badge-sm">Verified</span>}</p>
              <p className="text-sm text-base-content/70">{tutor?.bio || "MentorLagbe tutor"}</p>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <dialog className="modal modal-open">
          <form onSubmit={apply} className="modal-box space-y-3">
            <h3 className="font-bold text-lg">Apply for {t.title}</h3>
            <input required value={f.studentPhone} onChange={set("studentPhone")} placeholder="Phone number" className="input input-bordered w-full" />
            <input required value={f.preferredSchedule} onChange={set("preferredSchedule")} placeholder="Preferred schedule (e.g. Sat, Mon 6 PM)" className="input input-bordered w-full" />
            <textarea required value={f.studentNote} onChange={set("studentNote")} placeholder="Learning note" className="textarea textarea-bordered w-full" />
            <div className="modal-action">
              <button type="button" className="btn" onClick={() => setOpen(false)}>Cancel</button>
              <button disabled={busy} className="btn btn-primary">{busy ? "Sending..." : "Submit application"}</button>
            </div>
          </form>
        </dialog>
      )}
    </div>
  );
}