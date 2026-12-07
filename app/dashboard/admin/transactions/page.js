"use client";
import { useFetch } from "@/lib/api";
import { Loader, PageTitle, Table } from "@/components/ui";

export default function Transactions() {
  const { data, loading } = useFetch("/admin/transactions");
  if (loading || !data) return <Loader />;
  return (
    <>
      <PageTitle>Transactions</PageTitle>
      <Table heads={["User", "Email", "Role", "Plan", "Amount", "Transaction ID", "Date"]} empty={!data.length}>
        {data.map((p) => (
          <tr key={p._id}>
            <td className="font-medium">{p.userName}</td>
            <td>{p.userEmail}</td>
            <td className="capitalize">{p.userRole}</td>
            <td>{p.planName}</td>
            <td className="font-bold text-secondary">${p.amount}</td>
            <td className="text-xs">{p.transactionId}</td>
            <td>{new Date(p.paidAt).toLocaleDateString()}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
