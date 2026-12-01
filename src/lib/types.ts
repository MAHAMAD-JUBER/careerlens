export type Category =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Cloud & DevOps"
  | "AI/ML"
  | "Tools & Practices"
  | "Soft Skills";

// One entry in our dictionary
export type Skill = {
  name: string; // display name, e.g. "Node.js"
  category: Category;
  aliases: string[]; // other ways people write it, e.g. "node", "nodejs"
};

// What the extractor returns for a piece of text
export type ExtractedSkill = {
  name: string;
  category: Category;
  count: number; // how many times it was mentioned
};

export type SkillMatch = {
  name: string;
  category: Category;
  resumeCount: number; // mentions in the resume (0 = missing)
  jobCount: number; // mentions in the job description (importance signal)
};

export type Priority = "High" | "Medium" | "Low";

export type Recommendation = {
  skill: string;
  priority: Priority;
  tip: string;
};

export type CategoryStat = {
  category: Category;
  matched: number;
  total: number;
};

export type AnalysisResult = {
  id: string;
  createdAt: string;
  score: number; // 0 to 100
  breakdown: { skillCoverage: number; textSimilarity: number }; // each 0 to 100
  matched: SkillMatch[];
  missing: SkillMatch[];
  extra: ExtractedSkill[]; // in your resume but not requested by the job
  categories: CategoryStat[];
  recommendations: Recommendation[];
  resumeWords: number;
  jobWords: number;
  jobPreview: string; // first characters of the job description, for the history list
};