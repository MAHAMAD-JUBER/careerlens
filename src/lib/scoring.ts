import { extractSkills, tfidfCosine } from "./nlp";
import { buildRecommendations } from "./recommendations";
import type { AnalysisResult, Category, CategoryStat, SkillMatch } from "./types";

const SKILL_WEIGHT = 0.7;
const SIMILARITY_WEIGHT = 0.3;

// A skill mentioned many times counts more, but we cap it so one word cannot dominate.
const weightOf = (jobCount: number) => Math.min(jobCount, 3);

export const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export function analyze(resume: string, job: string): AnalysisResult | null {
  const resumeSkills = extractSkills(resume);
  const jobSkills = extractSkills(job);

  // Without any skills in the job description there is nothing to compare against.
  if (jobSkills.length === 0) return null;

  const resumeByName = new Map(resumeSkills.map((s) => [s.name, s] as const));
  const jobNames = new Set(jobSkills.map((s) => s.name));

  const matched: SkillMatch[] = [];
  const missing: SkillMatch[] = [];
  let totalWeight = 0;
  let matchedWeight = 0;

  for (const jobSkill of jobSkills) {
    const resumeCount = resumeByName.get(jobSkill.name)?.count ?? 0;
    const item: SkillMatch = {
      name: jobSkill.name,
      category: jobSkill.category,
      resumeCount,
      jobCount: jobSkill.count,
    };
    const weight = weightOf(jobSkill.count);
    totalWeight += weight;
    if (resumeCount > 0) {
      matched.push(item);
      matchedWeight += weight;
    } else {
      missing.push(item);
    }
  }

  const extra = resumeSkills.filter((s) => !jobNames.has(s.name));

  const skillCoverage = matchedWeight / totalWeight; // 0..1
  const textSimilarity = tfidfCosine(resume, job); // 0..1
  const score = Math.round((SKILL_WEIGHT * skillCoverage + SIMILARITY_WEIGHT * textSimilarity) * 100);

  // Per-category breakdown for the chart (only categories the job actually asks about).
  const byCategory = new Map<Category, CategoryStat>();
  for (const skill of [...matched, ...missing]) {
    const stat = byCategory.get(skill.category) ?? { category: skill.category, matched: 0, total: 0 };
    stat.total += 1;
    if (skill.resumeCount > 0) stat.matched += 1;
    byCategory.set(skill.category, stat);
  }

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    score,
    breakdown: {
      skillCoverage: Math.round(skillCoverage * 100),
      textSimilarity: Math.round(textSimilarity * 100),
    },
    matched,
    missing,
    extra,
    categories: Array.from(byCategory.values()),
    recommendations: buildRecommendations(missing),
    resumeWords: countWords(resume),
    jobWords: countWords(job),
    jobPreview: job.trim().replace(/\s+/g, " ").slice(0, 140),
  };
}