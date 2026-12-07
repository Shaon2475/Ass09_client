import Link from "next/link";

export default function TuitionCard({ t }) {
  const rv = t.reviews || [];
  const avg = rv.length ? (rv.reduce((n, r) => n + r.rating, 0) / rv.length).toFixed(1) : null;
  return (
    <div className="group card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl transition duration-300 h-full overflow-hidden">
      <figure className="h-48 relative overflow-hidden">
        <img src={t.bannerImage} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        <span className="badge badge-primary absolute top-3 left-3">{t.subject}</span>
        <span className={`badge absolute top-3 right-3 ${t.mode === "Online" ? "badge-secondary" : "badge-accent"}`}>{t.mode}</span>
      </figure>
      <div className="card-body p-5 gap-2">
        <h3 className="font-bold text-lg leading-snug line-clamp-2 min-h-14">{t.title}</h3>
        <p className="text-sm text-base-content/70">{t.classLevel} · {t.daysPerWeek} days a week</p>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium">{t.tutorName}</span>
          {t.tutorVerified && <span className="badge badge-success badge-soft badge-sm">Verified</span>}
          {avg && <span className="ml-auto font-semibold text-accent">★ {avg}</span>}
        </div>
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-base-300">
          <p className="text-xl font-extrabold text-primary">৳{t.monthlyFee}<span className="text-xs font-normal text-base-content/60"> /month</span></p>
          <Link href={`/tuitions/${t._id}`} className="btn btn-primary btn-sm">View Details</Link>
        </div>
      </div>
    </div>
  );
}
