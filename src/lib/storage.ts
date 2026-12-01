import type { AnalysisResult } from "./types";

const KEY = "careerlens:history:v1";
const MAX_ITEMS = 20;

export function getHistory(): AnalysisResult[] {
  if (typeof window === "undefined") return []; // not in the browser (server render)
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return []; // corrupted data or storage blocked
  }
}

function write(items: AnalysisResult[]): boolean {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
    return true;
  } catch {
    return false; // storage full or disabled (for example private mode)
  }
}

export function saveAnalysis(result: AnalysisResult): boolean {
  const others = getHistory().filter((item) => item.id !== result.id);
  return write([result, ...others].slice(0, MAX_ITEMS)); // newest first, keep 20
}

export function deleteAnalysis(id: string): void {
  write(getHistory().filter((item) => item.id !== id));
}

export function clearHistory(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* nothing to do */
  }
}