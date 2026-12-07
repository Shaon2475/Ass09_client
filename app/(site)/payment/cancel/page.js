import Link from "next/link";

export default function Cancel() {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <p className="text-6xl">😕</p>
      <h1 className="text-3xl font-extrabold mt-4">Payment cancelled</h1>
      <p className="mt-2 text-base-content/70">No money was taken. You can upgrade whenever you are ready.</p>
      <Link href="/pricing" className="btn btn-primary mt-6">Back to Pricing</Link>
    </div>
  );
}
