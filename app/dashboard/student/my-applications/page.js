"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { api, useFetch } from "@/lib/api";
import { Loader, PageTitle, StatusBadge, Table } from "@/components/ui";

export default function MyApplications() {
  const { data, loading, reload } = useFetch("/student/applications");
  if (loading || !data) return <Loader />;

  const cancel = async (id) => {
    if (!confirm("Cancel this application?")) return;
    try { await api(`/applications/${id}`, { method: "DELETE" }); toast.success("Application cancelled"); reload(); }
    catch (e) { toast.error(e.message); }
  };

  return (
    <>
      <PageTitle>My Applications</PageTitle>
      <Table heads={["Tuition", "Tutor", "Fee", "Applied", "Status", "Action"]} empty={!data.length}>
        {data.map((a) => (
          <tr key={a._id}>
            <td className="font-medium">{a.tuitionTitle}</td>
            <td>{a.tutorName}<br /><span className="text-xs text-base-content/60">{a.tutorEmail}</span></td>
            <td>৳{a.monthlyFee}</td>
            <td>{new Date(a.appliedAt).toLocaleDateString()}</td>
            <td><StatusBadge s={a.status} /></td>
            <td>
              {a.status === "pending" && <button onClick={() => cancel(a._id)} className="btn btn-error btn-soft btn-xs">Cancel</button>}
              {a.status === "accepted" && <Link href={`/tuitions/${a.tuitionId}#reviews`} className="btn btn-primary btn-soft btn-xs">Write review</Link>}
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}