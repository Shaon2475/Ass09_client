import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
      <p className="text-7xl font-extrabold text-primary">404</p>
      <h1 className="text-2xl font-bold">This page could not be found</h1>
      <p className="text-base-content/70">The link may be broken or the page was moved.</p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}
