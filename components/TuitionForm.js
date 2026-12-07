"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import ImageUpload from "./ImageUpload";
import { SUBJECTS, LEVELS } from "@/lib/constants";

const empty = { title: "", subject: "Math", classLevel: "SSC", mode: "Online", location: "", monthlyFee: "", daysPerWeek: 3, bannerImage: "", description: "" };

export default function TuitionForm({ initial = empty, onSubmit, label }) {
  const [f, setF] = useState(initial);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!f.bannerImage) return toast.error("Please upload a banner image");
    setBusy(true);
    await onSubmit(f);
    setBusy(false);
  };
  const input = (k, text, type = "text") => (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-medium">{text}</span>
      <input required type={type} min={type === "number" ? 1 : undefined} value={f[k]} onChange={set(k)} className="input input-bordered w-full" />
    </label>
  );
  const select = (k, text, opts) => (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-medium">{text}</span>
      <select value={f[k]} onChange={set(k)} className="select select-bordered w-full">{opts.map((o) => <option key={o}>{o}</option>)}</select>
    </label>
  );

  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
      <div className="sm:col-span-2">{input("title", "Title")}</div>
      {select("subject", "Subject", SUBJECTS)}
      {select("classLevel", "Class level", LEVELS)}
      {select("mode", "Mode", ["Online", "Offline"])}
      {input("location", "Location (or meeting platform)")}
      {input("monthlyFee", "Monthly fee (৳)", "number")}
      {input("daysPerWeek", "Days per week", "number")}
      <label className="flex flex-col gap-1 sm:col-span-2">
        <span className="text-sm font-medium">Description</span>
        <textarea required rows={4} value={f.description} onChange={set("description")} className="textarea textarea-bordered w-full" />
      </label>
      <div className="sm:col-span-2">
        <span className="text-sm font-medium block mb-1">Banner image</span>
        <ImageUpload value={f.bannerImage} onChange={(url) => setF({ ...f, bannerImage: url })} />
      </div>
      <button disabled={busy} className="btn btn-primary sm:col-span-2">{busy ? "Saving..." : label}</button>
    </form>
  );
}
