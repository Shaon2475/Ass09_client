"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { Loader } from "@/components/ui";
import { Logo } from "@/components/Navbar";
import ThemeToggle from "@/components/ThemeToggle";

const menus = {
  student: [["📊", "Overview", "/dashboard/student"], ["📚", "My Applications", "/dashboard/student/my-applications"], ["♥", "Saved Tuitions", "/dashboard/student/saved"]],
  tutor: [["📊", "Overview", "/dashboard/tutor"], ["➕", "Post a Tuition", "/dashboard/tutor/post-tuition"], ["🗂️", "My Tuitions", "/dashboard/tutor/my-tuitions"], ["👥", "Applicants", "/dashboard/tutor/applicants"]],
  admin: [["📊", "Overview", "/dashboard/admin"], ["👤", "Users", "/dashboard/admin/users"], ["✅", "Tuitions", "/dashboard/admin/tuitions"], ["💳", "Transactions", "/dashboard/admin/transactions"]],
};

export default function DashboardLayout({ children }) {
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(true);

  // user stays logged in on reload: we only redirect AFTER the session check finished
  const wrong = user && ["student", "tutor", "admin"].some((r) => path.startsWith(`/dashboard/${r}`) && r !== user.role);
  useEffect(() => { setOpen(window.innerWidth >= 1024); }, []);
  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace("/sign-in");
    else if (user.roleSet === false) router.replace("/choose-role"); // new Google user: pick Student or Tutor first
    else if (wrong) router.replace(`/dashboard/${user.role}`);
  }, [isPending, user, wrong, router]);

  if (isPending || !user || wrong || user.roleSet === false) return <Loader />;

  const logout = async () => { await authClient.signOut(); clearToken(); toast.success("Signed out"); router.push("/"); };
  const items = [...menus[user.role], ["⚙️", "Update Profile", "/dashboard/profile"]];
  const avatar = user.image || `https://i.pravatar.cc/80?u=${user.email}`;

  return (
    <div className="flex min-h-screen bg-base-200">
      <aside className={`${open ? "w-64" : "w-0"} fixed lg:sticky top-0 h-screen z-30 overflow-hidden transition-all duration-300 bg-neutral text-neutral-content shrink-0`}>
        <div className="w-64 h-full flex flex-col p-4">
          <div className="mb-6"><Logo /></div>
          <div className="flex items-center gap-3 bg-white/10 rounded-box p-3 mb-6">
            <img src={avatar} alt="" className="w-11 h-11 rounded-full object-cover" />
            <div className="min-w-0">
              <p className="font-semibold truncate">{user.name}</p>
              <p className="text-xs opacity-70 capitalize">{user.role} · {user.plan === "pro" ? "Pro" : "Free"} plan</p>
            </div>
          </div>
          <ul className="menu w-full gap-1 p-0 flex-1">
            {items.map(([icon, n, h]) => (
              <li key={h}>
                <Link href={h} onClick={() => window.innerWidth < 1024 && setOpen(false)} className={`flex gap-3 ${path === h ? "bg-primary text-primary-content" : "hover:bg-white/10"}`}>
                  <span className="w-5 text-center">{icon}</span>{n}
                </Link>
              </li>
            ))}
          </ul>
          <button onClick={logout} className="btn btn-sm btn-outline border-white/30 text-neutral-content">Sign Out</button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <div className="sticky top-0 z-20 flex items-center justify-between bg-base-100/90 backdrop-blur border-b border-base-300 px-4 h-16">
          <button onClick={() => setOpen(!open)} className="btn btn-square btn-ghost" aria-label="Toggle sidebar">☰</button>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className="btn btn-ghost btn-sm hidden sm:inline-flex">Back to site</Link>
            <span className="badge badge-primary capitalize">{user.role}</span>
            <img src={avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
          </div>
        </div>
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}