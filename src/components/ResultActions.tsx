"use client";

import { Download, Printer } from "lucide-react";
import { toast } from "sonner";
import { buildReport, downloadFile } from "@/lib/report";
import type { AnalysisResult } from "@/lib/types";

export default function ResultActions({ result }: { result: AnalysisResult }) {
  function handleDownload() {
    const date = result.createdAt.slice(0, 10); // "2026-12-01"
    downloadFile(`careerlens-report-${date}.md`, buildReport(result));
    toast.success("Report downloaded");
  }

  return (
    <div className="no-print flex flex-wrap justify-end gap-2">
      <button onClick={handleDownload} className="btn btn-secondary">
        <Download size={16} /> Download report
      </button>
      <button onClick={() => window.print()} className="btn btn-secondary">
        <Printer size={16} /> Print / Save as PDF
      </button>
    </div>
  );
}