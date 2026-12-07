"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFetch } from "@/lib/api";
import TuitionCard from "@/components/TuitionCard";
import Pricing from "@/components/Pricing";
import { Reveal, Counter } from "@/components/Reveal";
import { CardSkeleton, Section } from "@/components/ui";

const steps = [
  ["Create your account", "Sign up as a Student or a Tutor in a minute."],
  ["Post or browse", "Tutors publish batches. Students search by subject, level and mode."],
  ["Apply and get accepted", "Students send an application and tutors accept it from their dashboard."],
  ["Learn and grow", "Study online or at home, and upgrade to Pro whenever you like."],
];
const subjects = [
  ["📐", "Math", "Algebra to calculus", "bg-primary/10 text-primary"],
  ["⚛️", "Physics", "Mechanics and more", "bg-info/10 text-info"],
  ["💻", "Programming", "Python, JavaScript, web", "bg-secondary/10 text-secondary"],
  ["🗣️", "IELTS", "Band 7+ preparation", "bg-accent/20 text-accent"],
];
const stats = [[1200, "", 0, "Verified tutors"], [8500, "+", 0, "Happy students"], [40, "+", 0, "Subjects covered"], [4.8, "/5", 1, "Average rating"]];

export default function Home() {
  const { data, loading } = useFetch("/tuitions?limit=6", false);
    const { data: latest } = useFetch("/reviews/latest?limit=6", false); 
  const [q, setQ] = useState("");
  const router = useRouter();
  const go = (e) => { e.preventDefault(); router.push(`/tuitions?search=${encodeURIComponent(q)}`); };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10">
        <div className="absolute inset-0 dots opacity-60" />
        <div className="relative max-w-7xl mx-auto px-4 py-14 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div className="rise">
            <span className="badge badge-secondary badge-soft mb-5">Online and home tuition across Bangladesh</span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05]">Find Your Ideal Tutor or Mentorship Batch Today</h1>
            <p className="mt-5 text-lg text-base-content/70 max-w-xl">Search verified tutors by subject, class level, mode and monthly budget, then apply in a few clicks.</p>
            <form onSubmit={go} className="mt-8 flex bg-base-100 rounded-box shadow-lg border border-base-300 p-2 max-w-xl">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a subject, e.g. Physics" className="flex-1 min-w-0 bg-transparent px-4 outline-none" />
              <button className="btn btn-primary">Browse Tuitions</button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2 items-center text-sm">
              <span className="text-base-content/60">Popular:</span>
              {subjects.map(([, s]) => <Link key={s} href={`/tuitions?subject=${s}`} className="badge badge-lg badge-outline hover:badge-primary">{s}</Link>)}
            </div>
          </div>
          <img src="/hero.svg" alt="Tutor teaching a student in an online class" className="w-full max-w-lg mx-auto rise" />
        </div>
      </section>

      <Section title="Featured Tuitions" sub="The latest approved batches from our tutors.">
        {loading ? <CardSkeleton /> : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data?.items.map((t, i) => <Reveal key={t._id} delay={i * 80} className="h-full"><TuitionCard t={t} /></Reveal>)}
            </div>
            <div className="text-center mt-10"><Link href="/tuitions" className="btn btn-primary">See All Tuitions</Link></div>
          </>
        )}
      </Section>

      <Section id="how-it-works" alt title="How MentorLagbe Works" sub="From sign up to your first class in four simple steps.">
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-primary/25" />
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 120} className="relative text-center px-2">
              <div className="relative z-10 mx-auto w-16 h-16 rounded-full bg-primary text-primary-content text-2xl font-bold flex items-center justify-center ring-8 ring-base-200 font-display">{i + 1}</div>
              <h3 className="font-bold text-lg mt-5">{t}</h3>
              <p className="text-sm text-base-content/70 mt-2">{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Pricing Plans" sub="Start free. Go Pro when you need more. Cancel anytime.">
        <Reveal><Pricing /></Reveal>
      </Section>

      <Section alt title="Top Subjects" sub="Pick a subject and see the best batches.">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map(([e, s, d, c], i) => (
            <Reveal key={s} delay={i * 80} className="h-full">
              <Link href={`/tuitions?subject=${s}`} className="card bg-base-100 border border-base-300 hover:shadow-lg transition h-full">
                <div className="card-body items-center text-center">
                  <span className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${c}`}>{e}</span>
                  <h3 className="font-bold text-lg">{s}</h3>
                  <p className="text-sm text-base-content/70">{d}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="bg-neutral text-neutral-content">
        <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map(([n, suf, dec, label]) => (
            <div key={label}>
              <p className="text-4xl md:text-5xl font-extrabold text-white font-display"><Counter to={n} suffix={suf} decimals={dec} /></p>
              <p className="mt-2 text-sm opacity-70">{label}</p>
            </div>
          ))}
        </div>
      </section>

            <Section title="What Our Learners Say" sub="Real reviews written by students after their tuition was accepted.">
        {!latest?.length ? (
          <p className="text-center text-base-content/60">No reviews yet. <Link href="/tuitions" className="link link-primary">Browse tuitions</Link> and be the first to share your experience.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {latest.map((r, i) => (
              <Reveal key={`${r.tuitionId}-${i}`} delay={i * 100} className="h-full">
                <div className="card bg-base-100 border border-base-300 h-full">
                  <div className="card-body">
                    <p className="text-accent text-lg">{"★".repeat(r.rating)}<span className="text-base-300">{"★".repeat(5 - r.rating)}</span></p>
                    <p className="flex-1 leading-relaxed">“{r.feedback}”</p>
                    <div className="flex items-center gap-3 pt-2">
                      <span className="w-10 h-10 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold">{r.name?.[0]}</span>
                      <div><p className="font-semibold leading-tight">{r.name}</p><p className="text-xs text-base-content/60 line-clamp-1">Student · {r.tuitionTitle}</p></div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <section className="max-w-7xl mx-auto px-4 pb-20">
        <Reveal>
          <div className="rounded-box bg-gradient-to-r from-primary to-secondary text-primary-content p-8 md:p-14 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold">Ready to start learning or teaching?</h2>
            <p className="mt-3 opacity-90 max-w-xl mx-auto">Join MentorLagbe today. It is free to sign up.</p>
            <div className="mt-8 flex gap-3 justify-center flex-wrap">
              <Link href="/sign-up" className="btn btn-accent">Create a free account</Link>
              <Link href="/tuitions" className="btn btn-outline border-white/60 text-primary-content">Browse Tuitions</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
