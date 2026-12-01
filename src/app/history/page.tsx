"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, Eye, History as HistoryIcon, Sparkles, Trash2 } from "lucide-react";
import ResultsDashboard from "@/components/ResultsDashboard";
import { scoreBand } from "@/components/ScoreRing";
import { clearHistory, deleteAnalysis, getHistory } from "@/lib/storage";
import type { AnalysisResult } from "@/lib/types";

export default function HistoryPage() {
  // null means "still loading from the browser"
  const [items, setItems] = useState<AnalysisResult[] | null>(null);
  const [selected, setSelected] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    // Read saved analyses once the page is in the browser.
    // Deferring by one tick keeps setState out of the effect's synchronous body.
    const timer = setTimeout(() => setItems(getHistory()), 0);
    return () => clearTimeout(timer);
  }, []);

  function remove(id: string) {
    deleteAnalysis(id);
    setItems(getHistory());
    toast.success("Analysis deleted");
  }

  function removeAll() {
    if (!window.confirm("Delete all saved analyses? This cannot be undone.")) return;
    clearHistory();
    setItems([]);
    toast.success("History cleared");
  }

  if (selected) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <button onClick={() => setSelected(null)} className="btn btn-secondary">
          <ArrowLeft size={16} /> Back to history
        </button>
        <div className="mt-6">
          <ResultsDashboard result={selected} />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">History</h1>
          <p className="mt-1.5 text-sm text-subtle">
            Saved in this browser only. Nothing is sent to a database.
          </p>
        </div>
        {items && items.length > 0 && (
          <button onClick={removeAll} className="btn btn-secondary">
            <Trash2 size={16} /> Clear all
          </button>
        )}
      </div>

      <div className="mt-6 space-y-3">
        {items === null &&
          [0, 1, 2].map((n) => <div key={n} className="card h-24 animate-pulse bg-slate-100" />)}

        {items && items.length === 0 && (
          <div className="card flex flex-col items-center border-dashed px-6 py-16 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
              <HistoryIcon size={22} />
            </div>
            <h2 className="mt-4 font-semibold">No analyses yet</h2>
            <p className="mt-1 max-w-sm text-sm text-subtle">
              Run your first analysis and it will appear here automatically.
            </p>
            <Link href="/analyze" className="btn btn-primary mt-6">
              <Sparkles size={16} /> Analyze a match
            </Link>
          </div>
        )}

        {items?.map((item) => {
          const band = scoreBand(item.score);
          return (
            <div key={item.id} className="card flex items-center gap-4 p-4 sm:p-5">
              <div
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-lg font-semibold"
                style={{ color: band.color, backgroundColor: `${band.color}1a` }}
              >
                {item.score}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{item.jobPreview}</p>
                <p className="mt-1 text-xs text-subtle">
                  {new Date(item.createdAt).toLocaleString(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}{" "}
                  · {item.matched.length} matched · {item.missing.length} missing
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => setSelected(item)} className="btn btn-secondary px-3" aria-label="View analysis">
                  <Eye size={16} />
                </button>
                <button onClick={() => remove(item.id)} className="btn btn-secondary px-3" aria-label="Delete analysis">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}