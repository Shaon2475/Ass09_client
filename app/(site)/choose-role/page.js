"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { Loader } from "@/components/ui";

const options = [
  { role: "student", icon: "🎓", title: "I am a Student", text: "Find tutors, apply for tuitions and track your applications." },
  { role: "tutor", icon: "👩‍🏫", title: "I am a Tutor", text: "Post tuition batches and manage the students who apply." },
];

// New Google users land here once, to choose their role
export default function ChooseRole() {
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const router = useRouter();
  const [role, setRole] = useState("student");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace("/sign-in");
    else if (user.roleSet !== false) router.replace("/dashboard"); // role already chosen
  }, [isPending, user, router]);

  if (isPending || !user || user.roleSet !== false) return <Loader />;

  const save = async () => {
    setBusy(true);
    try {
      await api("/choose-role", { method: "POST", body: { role } });
      toast.success("Welcome to MentorLagbe!");
      window.location.assign("/dashboard"); // full reload so the session shows the new role
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="card bg-base-100 border border-base-300 shadow-lg card-body gap-5">
        <div className="text-center">
          <h1 className="text-2xl font-extrabold">Welcome, {user.name?.split(" ")[0]}!</h1>
          <p className="text-base-content/70 mt-1">How will you use MentorLagbe?</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {options.map((o) => (
            <button key={o.role} type="button" onClick={() => setRole(o.role)}
              className={`text-left rounded-box border-2 p-4 transition ${role === o.role ? "border-primary bg-primary/10" : "border-base-300 hover:border-primary/50"}`}>
              <div className="text-3xl mb-2">{o.icon}</div>
              <p className="font-bold">{o.title}</p>
              <p className="text-sm text-base-content/70 mt-1">{o.text}</p>
            </button>
          ))}
        </div>
        <button onClick={save} disabled={busy} className="btn btn-primary">{busy ? "Saving..." : "Continue"}</button>
      </div>
    </div>
  );
}