"use client";
import toast from "react-hot-toast";
import { api, useFetch } from "@/lib/api";
import { Loader, PageTitle, Table } from "@/components/ui";

export default function Users() {
  const { data, loading, reload } = useFetch("/admin/users");
  if (loading || !data) return <Loader />;

  const changeRole = async (id, role) => {
    try { await api(`/admin/users/${id}/role`, { method: "PATCH", body: { role } }); toast.success("Role updated"); reload(); }
    catch (e) { toast.error(e.message); }
  };

  return (
    <>
      <PageTitle>User Management</PageTitle>
      <Table heads={["Name", "Email", "Plan", "Role"]} empty={!data.length}>
        {data.map((u) => (
          <tr key={u._id}>
            <td className="font-medium">{u.name}</td>
            <td>{u.email}</td>
            <td><span className="badge badge-soft badge-info capitalize">{u.plan || "free"}</span></td>
            <td>
              <select value={u.role} onChange={(e) => changeRole(u._id, e.target.value)} className="select select-bordered select-sm">
                <option>student</option><option>tutor</option><option>admin</option>
              </select>
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}
