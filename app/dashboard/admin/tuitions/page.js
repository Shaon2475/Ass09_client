"use client";
import toast from "react-hot-toast";
import { api, useFetch } from "@/lib/api";
import { Loader, PageTitle, StatusBadge, Table } from "@/components/ui";

export default function AdminTuitions() {
  const { data, loading, reload } = useFetch("/admin/tuitions");
  if (loading || !data) return <Loader />;

  const decide = async (id, approvalStatus) => {
    try { await api(`/admin/tuitions/${id}/approval`, { method: "PATCH", body: { approvalStatus } }); toast.success(`Tuition ${approvalStatus}`); reload(); }
    catch (e) { toast.error(e.message); }
  };

  return (
    <>
      <PageTitle>Tuition Approval</PageTitle>
      <Table heads={["Title", "Tutor", "Subject", "Fee", "Status", "Action"]} empty={!data.length}>
        {data.map((t) => (
          <tr key={t._id}>
            <td className="font-medium">{t.title}</td>
            <td>{t.tutorName}<br /><span className="text-xs text-base-content/60">{t.tutorEmail}</span></td>
            <td>{t.subject}</td>
            <td>৳{t.monthlyFee}</td>
            <td><StatusBadge s={t.approvalStatus} /></td>
            <td className="space-x-1 whitespace-nowrap">
              <button onClick={() => decide(t._id, "approved")} className="btn btn-success btn-soft btn-xs">Approve</button>
              <button onClick={() => decide(t._id, "rejected")} className="btn btn-error btn-soft btn-xs">Reject</button>
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}
