import { AlertTriangle, BarChart3, CheckCircle2, Lightbulb, Plus } from "lucide-react";
import type { ReactNode } from "react";
import type { AnalysisResult } from "@/lib/types";
import CategoryChart from "./CategoryChart";
import Recommendations from "./Recommendations";
import ScoreRing from "./ScoreRing";
import SkillChips from "./SkillChips";
import ResultActions from "./ResultActions";

function Meter({ label, weight, value }: { label: string; weight: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-xs text-subtle">
          {value}% · {weight}
        </span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-brand-500" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function Section({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="card p-6">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        {icon}
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export default function ResultsDashboard({ result }: { result: AnalysisResult }) {
  const total = result.matched.length + result.missing.length;

  const stats = [
    { label: "Matched", value: result.matched.length },
    { label: "Missing", value: result.missing.length },
    { label: "Extra strengths", value: result.extra.length },
  ];

  return (
    <section className="print-area space-y-4">
      <h1 className="hidden text-2xl font-semibold print:block">
        CareerLens report · {new Date(result.createdAt).toLocaleDateString()}
      </h1>
      <ResultActions result={result} />
      <div className="card p-6 sm:p-8">
        <div className="flex flex-col items-center gap-8 md:flex-row">
          <ScoreRing score={result.score} />
          <div className="w-full flex-1">
            <h2 className="text-xl font-semibold tracking-tight">Your match result</h2>
            <p className="mt-1 text-sm text-subtle">
              You cover {result.matched.length} of the {total} skills this job asks for.
            </p>
            <div className="mt-5 space-y-4">
              <Meter label="Skill coverage" weight="70% of score" value={result.breakdown.skillCoverage} />
              <Meter label="Text similarity" weight="30% of score" value={result.breakdown.textSimilarity} />
            </div>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-6 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-semibold tracking-tight">{stat.value}</div>
              <div className="text-xs text-subtle">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Section icon={<CheckCircle2 size={16} className="text-emerald-600" />} title="Skills you have">
          <SkillChips
            tone="good"
            emptyText="None of the required skills were found in your resume."
            items={result.matched.map((s) => ({ name: s.name }))}
          />
        </Section>
        <Section icon={<AlertTriangle size={16} className="text-amber-600" />} title="Skills to add">
          <SkillChips
            tone="warn"
            emptyText="Nothing missing. Great coverage!"
            items={result.missing.map((s) => ({
              name: s.name,
              note: s.jobCount > 1 ? `${s.jobCount}x` : undefined,
            }))}
          />
          {result.missing.some((s) => s.jobCount > 1) && (
            <p className="mt-3 text-xs text-subtle">A number shows how many times the job mentions that skill.</p>
          )}
        </Section>
      </div>

      <Section icon={<BarChart3 size={16} className="text-brand-600" />} title="Coverage by category">
        <CategoryChart data={result.categories} />
      </Section>

      <Section icon={<Lightbulb size={16} className="text-brand-600" />} title="Recommended next steps">
        <Recommendations items={result.recommendations} />
      </Section>

      <Section icon={<Plus size={16} className="text-subtle" />} title="Extra skills in your resume">
        <SkillChips
          tone="neutral"
          emptyText="No additional skills detected."
          items={result.extra.map((s) => ({ name: s.name }))}
        />
        <p className="mt-3 text-xs text-subtle">
          These are not required by this job, but they can be useful for other roles.
        </p>
      </Section>
    </section>
  );
}