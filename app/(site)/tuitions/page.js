"use client";
import { useEffect, useState } from "react";
import { useFetch } from "@/lib/api";
import TuitionCard from "@/components/TuitionCard";
import { CardSkeleton } from "@/components/ui";
import { SUBJECTS, LEVELS } from "@/lib/constants";

export default function Browse() {
  const [text, setText] = useState("");
  const [f, setF] = useState({ search: "", subject: "", classLevel: "", mode: "" });
  const [page, setPage] = useState(1);
  const [ready, setReady] = useState(false);

  // read ?search= and ?subject= from the home page links
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const search = p.get("search") || "";
    setText(search);
    setF((x) => ({ ...x, search, subject: p.get("subject") || "" }));
    setReady(true);
  }, []);

  const qs = new URLSearchParams({ ...f, page, limit: 9 }).toString();
  const { data, loading } = useFetch(ready ? `/tuitions?${qs}` : null, false);

  const change = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setPage(1); };
  const search = (e) => { e.preventDefault(); setF({ ...f, search: text }); setPage(1); };
  const clear = () => { setText(""); setF({ search: "", subject: "", classLevel: "", mode: "" }); setPage(1); };
  const sel = (k, label, opts) => (
    <select value={f[k]} onChange={change(k)} className="select select-bordered w-full">
      <option value="">{label}</option>{opts.map((o) => <option key={o}>{o}</option>)}
    </select>
  );

  return (
    <>
      <div className="bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10 border-b border-base-300">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold">Browse Tuitions</h1>
          <p className="mt-3 text-base-content/70">Search by title or subject, then narrow down with filters.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_1fr] mb-8 bg-base-100 p-4 rounded-box border border-base-300 shadow-sm">
          <form onSubmit={search} className="join w-full">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search title or subject" className="input input-bordered join-item w-full" />
            <button className="btn btn-primary join-item">Search</button>
          </form>
          {sel("subject", "All subjects", SUBJECTS)}
          {sel("classLevel", "All class levels", LEVELS)}
          {sel("mode", "Online / Offline", ["Online", "Offline"])}
        </div>

        {!ready || loading ? <CardSkeleton n={9} /> : !data?.items.length ? (
          <div className="text-center py-16">
            <p className="text-base-content/70 mb-4">No tuitions match your search. Try another keyword or clear the filters.</p>
            <button onClick={clear} className="btn btn-primary">Clear filters</button>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-base-content/60">{data.total} tuition{data.total === 1 ? "" : "s"} found</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{data.items.map((t) => <TuitionCard key={t._id} t={t} />)}</div>
            <div className="join flex justify-center mt-10">
              <button className="join-item btn" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
              {Array.from({ length: data.pages }, (_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} className={`join-item btn ${page === i + 1 ? "btn-primary" : ""}`}>{i + 1}</button>
              ))}
              <button className="join-item btn" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
