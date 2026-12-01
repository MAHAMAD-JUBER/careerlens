import type { AnalysisResult } from "./types";

const bullets = (items: string[], empty: string) =>
  items.length ? items.map((item) => `- ${item}`) : [`- ${empty}`];

export function buildReport(r: AnalysisResult): string {
  const lines: string[] = [];

  lines.push("# CareerLens Report", "");
  lines.push(`Generated: ${new Date(r.createdAt).toLocaleString()}`, "");

  lines.push("## Match score", "");
  lines.push(`**${r.score} / 100**`, "");
  lines.push("| Component | Result | Weight in score |", "|---|---|---|");
  lines.push(`| Skill coverage | ${r.breakdown.skillCoverage}% | 70% |`);
  lines.push(`| Text similarity (TF-IDF) | ${r.breakdown.textSimilarity}% | 30% |`, "");
  lines.push(
    "Skill coverage is the share of the job's required skills found in the resume. " +
      "Skills the job mentions more often count more (capped at 3 mentions). " +
      "Text similarity is the TF-IDF cosine similarity between the two texts.",
    ""
  );

  lines.push("## Skills you have", "");
  lines.push(...bullets(r.matched.map((s) => `${s.name} (${s.category})`), "None found."), "");

  lines.push("## Skills to add", "");
  lines.push(
    ...bullets(
      r.missing.map((s) => `${s.name} (${s.category}), mentioned ${s.jobCount}x in the job description`),
      "Nothing missing."
    ),
    ""
  );

  lines.push("## Coverage by category", "");
  lines.push("| Category | You have | Job asks for |", "|---|---|---|");
  r.categories.forEach((c) => lines.push(`| ${c.category} | ${c.matched} | ${c.total} |`));
  lines.push("");

  lines.push("## Recommended next steps", "");
  if (r.recommendations.length === 0) {
    lines.push("You already cover every skill this job asks for.");
  } else {
    r.recommendations.forEach((rec, i) =>
      lines.push(`${i + 1}. **${rec.skill}** (${rec.priority} priority): ${rec.tip}`)
    );
  }
  lines.push("");

  lines.push("## Extra skills in your resume", "");
  lines.push(...bullets(r.extra.map((s) => s.name), "None detected."), "");

  lines.push("---", "");
  lines.push(
    "Method: dictionary-based skill extraction plus TF-IDF cosine similarity. " +
      "Only skills in the built-in dictionary are detected, so treat this as guidance, not a verdict."
  );

  return lines.join("\n");
}

export function downloadFile(filename: string, content: string, mime = "text/markdown") {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}