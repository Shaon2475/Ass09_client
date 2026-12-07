"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import ThemeToggle from "./ThemeToggle";

export const Logo = () => (
  <Link href="/" className="text-2xl font-extrabold text-primary">Mentor<span className="text-secondary">Lagbe</span></Link>
);
const links = [["Home", "/"], ["Browse Tuitions", "/tuitions"], ["Pricing", "/pricing"], ["How It Works", "/#how-it-works"]];

export default function Navbar() {
  const { data } = authClient.useSession();
  const user = data?.user;
  const router = useRouter();
  const path = usePathname();
  const logout = async () => {
    await authClient.signOut();
    clearToken();
    toast.success("Signed out");
    router.push("/");
  };
  const nav = links.map(([n, h]) => <li key={h}><Link href={h} className={path === h ? "text-primary font-semibold bg-primary/10" : ""}>{n}</Link></li>);

  return (
    <header className="sticky top-0 z-40 bg-base-100/90 backdrop-blur border-b border-base-300">
      <div className="navbar max-w-7xl mx-auto px-4">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-square">☰</div>
            <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box shadow w-56 mt-3 p-2 z-50">{nav}</ul>
          </div>
          <Logo />
        </div>
        <ul className="navbar-center hidden lg:flex menu menu-horizontal gap-1">{nav}</ul>
        <div className="navbar-end gap-2">
          <ThemeToggle />
          {user ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="flex items-center gap-2 cursor-pointer">
                <img src={user.image || `https://i.pravatar.cc/80?u=${user.email}`} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
                <div className="hidden sm:block leading-tight">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <span className="badge badge-primary badge-sm capitalize">{user.role}</span>{user.plan === "pro" && <span className="badge badge-accent badge-sm ml-1">Pro</span>}
                </div>
              </div>
              <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box shadow w-52 mt-3 p-2 z-50">
                <li><Link href="/dashboard">Dashboard</Link></li>
                <li><Link href="/dashboard/profile">Update Profile</Link></li>
                <li><button onClick={logout}>Sign Out</button></li>
              </ul>
            </div>
          ) : (
            <>
              <Link href="/sign-in" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link href="/sign-up" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
