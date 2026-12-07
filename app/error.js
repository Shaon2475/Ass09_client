"use client";
import Link from "next/link";
export default function Error({ reset }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
      <p className="text-5xl">⚠️</p>
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-base-content/70">Please try again. If it keeps happening, go back to the home page.</p>
      <div className="flex gap-3">
        <button onClick={reset} className="btn btn-outline btn-primary">Try again</button>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </div>
  );
}
