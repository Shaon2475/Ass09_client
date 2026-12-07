"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api, useFetch } from "@/lib/api";
import TuitionForm from "@/components/TuitionForm";
import { Loader, PageTitle, StatusBadge, Table } from "@/components/ui";

export default function MyTuitions() {
  const { data, loading, reload } = useFetch("/tutor/tuitions");
  const [editing, setEditing] = useState(null);
  if (loading || !data) return <Loader />;

  const run = async (fn, msg) => {
    try { await fn(); toast.success(msg); reload(); } catch (e) { toast.error(e.message); }
  };
  const remove = (id) => confirm("Delete this tuition?") && run(() => api(`/tuitions/${id}`, { method: "DELETE" }), "Tuition deleted");

  return (
    <>
      <PageTitle>My Tuitions</PageTitle>
      <Table heads={["Title", "Fee", "Approval", "Status", "Actions"]} empty={!data.length}>
        {data.map((t) => (
          <tr key={t._id}>
            <td className="font-medium">{t.title}<br /><span className="text-xs text-base-content/60">{t.subject} · {t.mode}</span></td>
            <td>৳{t.monthlyFee}</td>
            <td><StatusBadge s={t.approvalStatus} /></td>
            <td><span className={`badge badge-soft ${t.isActive ? "badge-success" : "badge-neutral"}`}>{t.isActive ? "Active" : "Closed"}</span></td>
            <td className="space-x-1 whitespace-nowrap">
              <button onClick={() => setEditing(t)} className="btn btn-primary btn-soft btn-xs">Edit</button>
              <button onClick={() => run(() => api(`/tuitions/${t._id}/toggle`, { method: "PATCH" }), "Status changed")} className="btn btn-secondary btn-soft btn-xs">{t.isActive ? "Close" : "Activate"}</button>
              <button onClick={() => remove(t._id)} className="btn btn-error btn-soft btn-xs">Delete</button>
            </td>
          </tr>
        ))}
      </Table>

      {editing && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <h3 className="font-bold text-lg mb-4">Edit tuition</h3>
            <TuitionForm initial={editing} label="Save changes" onSubmit={async (f) => {
              await run(() => api(`/tuitions/${editing._id}`, { method: "PUT", body: f }), "Tuition updated");
              setEditing(null);
            }} />
            <button className="btn btn-sm mt-3" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </dialog>
      )}
    </>
  );
}
