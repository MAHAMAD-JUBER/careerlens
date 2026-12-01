"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import {
  Briefcase,
  Eraser,
  FileText,
  Loader2,
  Sparkles,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import { SAMPLE_JOB, SAMPLE_RESUME } from "@/lib/sample";
import type { AnalysisResult } from "@/lib/types";
import ResultsDashboard from "@/components/ResultsDashboard";
import { saveAnalysis } from "@/lib/storage";

const MIN_WORDS = 30;
const MAX_CHARS = 10000;

const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

type Errors = { resume?: string; job?: string };

type FieldProps = {
  label: string;
  hint: string;
  icon: LucideIcon;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder: string;
};

function Field({ label, hint, icon: Icon, value, onChange, error, placeholder }: FieldProps) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600">
          <Icon size={18} />
        </div>
        <div>
          <h2 className="text-sm font-semibold">{label}</h2>
          <p className="text-xs text-subtle">{hint}</p>
        </div>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={MAX_CHARS}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`input mt-4 h-72 resize-none leading-relaxed ${
          error ? "border-red-400 focus:ring-red-100" : ""
        }`}
      />

      <div className="mt-2 flex items-center justify-between text-xs">
        <span className={error ? "text-red-600" : "text-transparent"}>{error ?? "ok"}</span>
        <span className="text-subtle">
          {countWords(value)} words · {value.length}/{MAX_CHARS}
        </span>
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  function validate() {
    const next: Errors = {};
    const r = countWords(resume);
    const j = countWords(job);
    if (r < MIN_WORDS) next.resume = `Add at least ${MIN_WORDS} words (you have ${r}).`;
    if (j < MIN_WORDS) next.job = `Add at least ${MIN_WORDS} words (you have ${j}).`;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function loadSample() {
    setResume(SAMPLE_RESUME);
    setJob(SAMPLE_JOB);
    setErrors({});
    toast.success("Sample loaded");
  }

  function clearAll() {
    setResume("");
    setJob("");
    setErrors({});
    setResult(null);
  }

  async function handleAnalyze() {
    if (!validate()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, job }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      const analysis = data as AnalysisResult;
      setResult(analysis);
      const saved = saveAnalysis(analysis);
      toast.success(`Match score: ${analysis.score}%`, {
        description: saved ? "Saved to your history." : "Could not save to history (browser storage unavailable).",
      });
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch {
      toast.error("Could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Analyze a match</h1>
          <p className="mt-1.5 text-sm text-subtle">
            Paste your resume and the job description. Plain text works best.
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={loadSample} className="btn btn-secondary" disabled={loading}>
            <Wand2 size={16} /> Load sample
          </button>
          <button onClick={clearAll} className="btn btn-secondary" disabled={loading}>
            <Eraser size={16} /> Clear
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Field
          label="Your resume"
          hint="Paste the text of your resume"
          icon={FileText}
          value={resume}
          onChange={(v) => {
            setResume(v);
            if (errors.resume) setErrors((e) => ({ ...e, resume: undefined }));
          }}
          error={errors.resume}
          placeholder="Skills, projects, experience, education..."
        />
        <Field
          label="Job description"
          hint="Paste the job posting you are targeting"
          icon={Briefcase}
          value={job}
          onChange={(v) => {
            setJob(v);
            if (errors.job) setErrors((e) => ({ ...e, job: undefined }));
          }}
          error={errors.job}
          placeholder="Responsibilities, requirements, preferred skills..."
        />
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={handleAnalyze} disabled={loading} className="btn btn-primary px-6 py-3">
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={16} /> Analyze match
            </>
          )}
        </button>
      </div>

      {result && (
        <div ref={resultsRef} className="mt-12 scroll-mt-24">
          <ResultsDashboard key={result.id} result={result} />
        </div>
      )}
    </main>
  );
}