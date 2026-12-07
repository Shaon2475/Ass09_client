"use client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import TuitionForm from "@/components/TuitionForm";
import { PageTitle } from "@/components/ui";

export default function PostTuition() {
  const router = useRouter();
  const submit = async (f) => {
    try {
      await api("/tuitions", { method: "POST", body: f });
      toast.success("Tuition submitted for admin approval");
      router.push("/dashboard/tutor/my-tuitions");
    } catch (e) { toast.error(e.message); }
  };
  return (
    <div className="max-w-3xl">
      <PageTitle>Post a Tuition</PageTitle>
      <div className="bg-base-100 border border-base-300 rounded-box p-6"><TuitionForm onSubmit={submit} label="Post tuition" /></div>
    </div>
  );
}
