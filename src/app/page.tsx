import Link from "next/link";
import { ArrowRight, Target, ListChecks, Lightbulb, FileText, History, Download } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Match score",
    text: "A 0 to 100 score combining weighted skill coverage with TF-IDF text similarity.",
  },
  {
    icon: ListChecks,
    title: "Skill gap analysis",
    text: "See matched skills, missing skills ranked by importance, and your extra strengths.",
  },
  {
    icon: Lightbulb,
    title: "Clear next steps",
    text: "Practical, rule-based recommendations for each skill you are missing.",
  },
];

const steps = [
  { icon: FileText, title: "Paste", text: "Add your resume text and a job description." },
  { icon: History, title: "Analyze", text: "Our NLP engine extracts skills and scores the match." },
  { icon: Download, title: "Act", text: "Review the dashboard, save it, and download a report." },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-brand-50 to-transparent" />
        <div className="mx-auto max-w-4xl px-4 pb-16 pt-20 text-center sm:px-6 sm:pt-28">
          <span className="inline-flex items-center rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-medium text-brand-700">
            Explainable NLP, no black box
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
            See how well your resume fits the job
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-subtle sm:text-lg">
            CareerLens compares your resume with a job description, scores the match, and shows
            exactly which skills to highlight or learn next.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/analyze" className="btn btn-primary px-6 py-3">
              Analyze my resume <ArrowRight size={16} />
            </Link>
            <Link href="/history" className="btn btn-secondary px-6 py-3">
              View history
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="card p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <f.icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-subtle">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <h2 className="text-center text-2xl font-semibold tracking-tight">How it works</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="flex gap-4">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-sm font-medium text-white">
                {i + 1}
              </div>
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-subtle">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}