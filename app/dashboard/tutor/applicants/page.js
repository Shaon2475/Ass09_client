"use client";
import toast from "react-hot-toast";
import { api, useFetch } from "@/lib/api";
import { Loader, PageTitle, StatusBadge, Table } from "@/components/ui";

export default function Applicants() {
  const { data, loading, reload } = useFetch("/tutor/applicants");
  if (loading || !data) return <Loader />;

  const setStatus = async (id, status) => {
    try { await api(`/applications/${id}/status`, { method: "PATCH", body: { status } }); toast.success(`Application ${status}`); reload(); }
    catch (e) { toast.error(e.message); }
  };

  return (
    <>
      <PageTitle>Applicants</PageTitle>
      <Table heads={["Student", "Phone", "Tuition", "Schedule", "Note", "Status", "Action"]} empty={!data.length}>
        {data.map((a) => (
          <tr key={a._id}>
            <td className="font-medium">{a.studentName}{a.priority && <span className="badge badge-accent badge-sm ml-2">Priority</span>}<br /><span className="text-xs text-base-content/60">{a.studentEmail}</span></td>
            <td>{a.studentPhone}</td>
            <td>{a.tuitionTitle}</td>
            <td>{a.preferredSchedule}</td>
            <td className="max-w-48">{a.studentNote}</td>
            <td><StatusBadge s={a.status} /></td>
            <td className="space-x-1 whitespace-nowrap">
              <button onClick={() => setStatus(a._id, "accepted")} className="btn btn-success btn-soft btn-xs">Accept</button>
              <button onClick={() => setStatus(a._id, "rejected")} className="btn btn-error btn-soft btn-xs">Reject</button>
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}
