"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import ImageUpload from "@/components/ImageUpload";
import { PageTitle } from "@/components/ui";

export default function Profile() {
  const { data, refetch } = authClient.useSession();
  const user = data.user;
  const [f, setF] = useState({ name: user.name || "", phone: user.phone || "", bio: user.bio || "", image: user.image || "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try { await api("/profile", { method: "PATCH", body: f }); await refetch(); toast.success("Profile updated"); }
    catch (err) { toast.error(err.message); }
    setBusy(false);
  };

  return (
    <div className="max-w-2xl">
      <PageTitle>Update Profile</PageTitle>
      <form onSubmit={save} className="bg-base-100 border border-base-300 rounded-box p-6 space-y-4">
        <ImageUpload value={f.image} onChange={(image) => setF({ ...f, image })} />
        <input required value={f.name} onChange={set("name")} placeholder="Full name" className="input input-bordered w-full" />
        <input disabled value={user.email} className="input input-bordered w-full" />
        <input value={f.phone} onChange={set("phone")} placeholder="Phone" className="input input-bordered w-full" />
        <textarea value={f.bio} onChange={set("bio")} placeholder="Short bio" rows={4} className="textarea textarea-bordered w-full" />
        <button disabled={busy} className="btn btn-primary">{busy ? "Saving..." : "Save changes"}</button>
      </form>
    </div>
  );
}
