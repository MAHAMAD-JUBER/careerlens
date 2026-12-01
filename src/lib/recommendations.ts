import type { Category, Priority, Recommendation, SkillMatch } from "./types";

const TIPS: Record<Category, (skill: string) => string> = {
  Languages: (s) => `Build a small project in ${s} and publish it on GitHub to show practical use.`,
  Frontend: (s) => `Rebuild one of your existing UI projects with ${s} and list it on your resume.`,
  Backend: (s) => `Add a ${s} service or endpoint to a project and document it in the README.`,
  Databases: (s) => `Use ${s} in a project: design the schema, write queries, and describe it in the README.`,
  "Cloud & DevOps": (s) => `Deploy a project using ${s} and write down the steps you followed.`,
  "AI/ML": (s) => `Complete a small hands-on ${s} exercise and add the notebook or code to GitHub.`,
  "Tools & Practices": (s) => `Apply ${s} to an existing project and mention it explicitly on your resume.`,
  "Soft Skills": (s) => `Add a concrete example that shows ${s.toLowerCase()}, such as a team project or a presentation.`,
};

function priorityFor(skill: SkillMatch): Priority {
  if (skill.category === "Soft Skills") return "Low";
  return skill.jobCount >= 2 ? "High" : "Medium";
}

// "missing" arrives already sorted by how often the job mentions each skill.
export function buildRecommendations(missing: SkillMatch[], limit = 6): Recommendation[] {
  return missing.slice(0, limit).map((skill) => ({
    skill: skill.name,
    priority: priorityFor(skill),
    tip: TIPS[skill.category](skill.name),
  }));
}