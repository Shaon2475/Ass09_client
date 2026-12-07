"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const Stars = ({ n }) => (
  <span className="text-accent">{"★".repeat(n)}<span className="text-base-300">{"★".repeat(5 - n)}</span></span>
);

// Review box for one tuition. Reviews are written by real students only and saved in MongoDB.
export default function ReviewBox({ tuitionId, reviews = [], onChange }) {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [status, setStatus] = useState(null); // this student's application status for the tuition
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  const box = useRef(null);

  const mine = reviews.find((r) => r.studentEmail === user?.email);
  const list = [...reviews].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const avg = reviews.length ? (reviews.reduce((n, r) => n + r.rating, 0) / reviews.length).toFixed(1) : null;

  useEffect(() => {
    if (user?.role !== "student") return;
    api("/student/applications")
      .then((l) => setStatus(l.find((a) => a.tuitionId === tuitionId)?.status || "none"))
      .catch(() => setStatus("none"));
  }, [user?.role, tuitionId]);

  // a student who already reviewed can edit: the form is filled with the old review
  useEffect(() => {
    if (mine) { setRating(mine.rating); setFeedback(mine.feedback); }
  }, [mine?.rating, mine?.feedback]);

  // links like /tuitions/ID#reviews scroll here
  useEffect(() => {
    if (window.location.hash === "#reviews") box.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (feedback.trim().length < 5) return toast.error("Please write at least 5 characters");
    setBusy(true);
    try {
      await api(`/tuitions/${tuitionId}/reviews`, { method: "POST", body: { rating, feedback: feedback.trim() } });
      toast.success(mine ? "Review updated" : "Thanks for your review!");
      onChange?.();
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(false);
  };

  let notice = null;
  if (!user) notice = <>Please <Link href="/sign-in" className="link link-primary">sign in as a student</Link> to write a review.</>;
  else if (user.role !== "student") notice = "Only students can write reviews.";
  else if (status === null) notice = "Checking your application...";
  else if (status === "none") notice = "Apply for this tuition first. You can review it after the tutor accepts your application.";
  else if (status === "pending") notice = "Your application is pending. You can review this tuition once the tutor accepts it.";
  else if (status === "rejected") notice = "Your application was not accepted, so you cannot review this tuition.";

  return (
    <section id="reviews" ref={box} className="mt-10 scroll-mt-24">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
        <h2 className="text-2xl font-bold">Student reviews</h2>
        {avg && <p className="font-semibold"><span className="text-accent text-xl">★</span> {avg} <span className="text-base-content/60 font-normal">({reviews.length} {reviews.length === 1 ? "review" : "reviews"})</span></p>}
      </div>

      <div className="bg-base-200 rounded-box p-5 mb-6">
        {notice ? (
          <p className="text-sm text-base-content/70">{notice}</p>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <p className="font-semibold">{mine ? "Edit your review" : "Write your review"}</p>
            <div className="rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <input key={n} type="radio" name="rating" aria-label={`${n} star`} className="mask mask-star-2 bg-accent" checked={rating === n} onChange={() => setRating(n)} />
              ))}
            </div>
            <textarea required maxLength={500} rows={4} value={feedback} onChange={(e) => setFeedback(e.target.value)}
              placeholder="How was your experience with this tuition?" className="textarea textarea-bordered w-full" />
            <div className="flex items-center justify-between">
              <span className="text-xs text-base-content/60">{feedback.length}/500</span>
              <button disabled={busy} className="btn btn-primary btn-sm">{busy ? "Saving..." : mine ? "Update review" : "Submit review"}</button>
            </div>
          </form>
        )}
      </div>

      {!list.length ? (
        <p className="text-base-content/60">No reviews yet. Be the first student to share your experience.</p>
      ) : (
        <div className="space-y-3">
          {list.map((r) => (
            <div key={r.studentEmail} className="border border-base-300 rounded-box p-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <p className="font-semibold">{r.studentName} {r.studentEmail === user?.email && <span className="badge badge-primary badge-soft badge-sm">You</span>}</p>
                <Stars n={r.rating} />
              </div>
              <p className="text-sm text-base-content/80 mt-1">{r.feedback}</p>
              <p className="text-xs text-base-content/50 mt-2">{new Date(r.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}