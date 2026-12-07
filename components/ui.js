import { Reveal } from "./Reveal";

export const Loader = () => (
  <div className="flex justify-center py-24"><span className="loading loading-spinner loading-lg text-primary" /></div>
);

// skeleton placeholder shown while tuition cards load
export const CardSkeleton = ({ n = 6 }) => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: n }, (_, i) => (
      <div key={i} className="rounded-box border border-base-300 overflow-hidden bg-base-100">
        <div className="skeleton h-48 rounded-none" />
        <div className="p-5 space-y-3">
          <div className="skeleton h-6 w-4/5" /><div className="skeleton h-4 w-1/2" /><div className="skeleton h-4 w-2/3" /><div className="skeleton h-9 w-full mt-4" />
        </div>
      </div>
    ))}
  </div>
);

export const Section = ({ id, title, sub, alt, children }) => (
  <section id={id} className={alt ? "bg-base-200" : ""}>
    <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
      <Reveal className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold">{title}</h2>
        {sub && <p className="mt-3 text-base-content/70 max-w-2xl mx-auto">{sub}</p>}
      </Reveal>
      {children}
    </div>
  </section>
);

export function StatCard({ label, value, tone = "primary", icon }) {
  const t = { primary: "bg-primary/10 text-primary", secondary: "bg-secondary/10 text-secondary", accent: "bg-accent/20 text-accent", info: "bg-info/10 text-info" }[tone];
  return (
    <div className="bg-base-100 rounded-box border border-base-300 p-5 flex items-center gap-4 shadow-sm">
      <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-2xl ${t}`}>{icon}</div>
      <div>
        <p className="text-sm text-base-content/60">{label}</p>
        <p className="text-3xl font-extrabold capitalize">{value}</p>
      </div>
    </div>
  );
}

export function StatusBadge({ s }) {
  const c = { pending: "badge-warning", approved: "badge-success", accepted: "badge-success", rejected: "badge-error" }[s] || "badge-ghost";
  return <span className={`badge badge-soft capitalize ${c}`}>{s}</span>;
}

export const PageTitle = ({ children }) => <h1 className="text-2xl md:text-3xl font-bold mb-6">{children}</h1>;

export const Table = ({ heads, empty, children }) => (
  <div className="overflow-x-auto bg-base-100 rounded-box border border-base-300">
    <table className="table [&_tbody_tr:hover]:bg-base-200/60">
      <thead className="bg-base-200"><tr>{heads.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>
        {empty ? <tr><td colSpan={heads.length} className="text-center py-12 text-base-content/60">Nothing here yet</td></tr> : children}
      </tbody>
    </table>
  </div>
);
