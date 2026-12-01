import { SKILLS } from "./skills";
import type { ExtractedSkill } from "./types";

/* ---------- 1. SKILL EXTRACTION ---------- */

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Build one matcher per alias, ONCE when the file loads (not on every request).
// The lookbehind/lookahead make sure we match whole words only:
// "java" must not match inside "javascript", and "sql" not inside "mysql".
// The optional "s?" lets "REST API" also match "REST APIs".
const MATCHERS = SKILLS.flatMap((skill) =>
  Array.from(new Set(skill.aliases)).map((alias) => ({
    skill,
    alias,
    regex: new RegExp(`(?<![a-z0-9])${escapeRegExp(alias)}s?(?![a-z0-9])`, "g"),
  }))
)
  // Longest alias first, so "tailwind css" is matched before "css".
  .sort((a, b) => b.alias.length - a.alias.length);

export function extractSkills(text: string): ExtractedSkill[] {
  let working = text.toLowerCase();
  const found = new Map<string, ExtractedSkill>();

  for (const { skill, regex } of MATCHERS) {
    working = working.replace(regex, (match) => {
      const entry = found.get(skill.name);
      if (entry) entry.count += 1;
      else found.set(skill.name, { name: skill.name, category: skill.category, count: 1 });
      // Blank out what we matched so shorter aliases cannot match it again.
      return " ".repeat(match.length);
    });
  }

  return Array.from(found.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/* ---------- 2. TF-IDF COSINE SIMILARITY ---------- */

const STOP_WORDS = new Set(
  ("a an and are as at be by for from has have in is it its of on or that the this to was were will with " +
    "you your we our they their i my me he she who which about into over than then so such not no can could " +
    "should would may might must also etc using use used work working experience years year strong good great " +
    "knowledge ability skills skill team looking required plus").split(" ")
);

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z][a-z0-9+#.]*/g) ?? [])
    .map((word) => word.replace(/\.+$/, ""))
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word));
}

function termCounts(tokens: string[]) {
  const counts = new Map<string, number>();
  tokens.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
  return counts;
}

// Returns a number from 0 (nothing in common) to 1 (identical vocabulary weighting).
export function tfidfCosine(a: string, b: string): number {
  const docA = termCounts(tokenize(a));
  const docB = termCounts(tokenize(b));
  if (docA.size === 0 || docB.size === 0) return 0;

  const vocabulary = new Set([...Array.from(docA.keys()), ...Array.from(docB.keys())]);
  let dot = 0;
  let normA = 0;
  let normB = 0;

  vocabulary.forEach((term) => {
    const inA = docA.has(term);
    const inB = docB.has(term);
    const df = (inA ? 1 : 0) + (inB ? 1 : 0); // in how many of our 2 documents it appears
    const idf = Math.log((1 + 2) / (1 + df)) + 1; // smoothed inverse document frequency
    const wa = inA ? (1 + Math.log(docA.get(term)!)) * idf : 0;
    const wb = inB ? (1 + Math.log(docB.get(term)!)) * idf : 0;
    dot += wa * wb;
    normA += wa * wa;
    normB += wb * wb;
  });

  return normA && normB ? dot / Math.sqrt(normA * normB) : 0;
}