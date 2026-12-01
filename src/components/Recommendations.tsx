import { CheckCircle2 } from "lucide-react";
import type { Priority, Recommendation } from "@/lib/types";

const BADGE: Record<Priority, string> = {
  High: "border-rose-100 bg-rose-50 text-rose-700",
  Medium: "border-amber-100 bg-amber-50 text-amber-700",
  Low: "border-line bg-slate-50 text-slate-600",
};

export default function Recommendations({ items }: { items: Recommendation[] }) {
  if (items.length === 0) {
    return (
      <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
        <CheckCircle2 size={18} />
        You already cover every skill this job asks for. Focus on showing real project evidence.
      </div>
    );
  }

  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={item.skill} className="flex gap-4 rounded-xl border border-line p-4">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-xs font-medium text-white">
            {index + 1}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-semibold">{item.skill}</h4>
              <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${BADGE[item.priority]}`}>
                {item.priority} priority
              </span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-subtle">{item.tip}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}