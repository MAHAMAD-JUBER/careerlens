import { NextResponse } from "next/server";
import { analyze, countWords } from "@/lib/scoring";

const MIN_WORDS = 30;
const MAX_CHARS = 10000;

export async function POST(request: Request) {
  let body: { resume?: unknown; job?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const { resume, job } = body ?? {};

  if (typeof resume !== "string" || typeof job !== "string") {
    return NextResponse.json({ error: "Both resume and job must be text." }, { status: 400 });
  }
  if (resume.length > MAX_CHARS || job.length > MAX_CHARS) {
    return NextResponse.json({ error: `Each text must be under ${MAX_CHARS} characters.` }, { status: 400 });
  }
  if (countWords(resume) < MIN_WORDS || countWords(job) < MIN_WORDS) {
    return NextResponse.json({ error: `Each text needs at least ${MIN_WORDS} words.` }, { status: 400 });
  }

  const result = analyze(resume, job);
  if (!result) {
    return NextResponse.json(
      { error: "We could not find any known skills in the job description. Try a more detailed posting." },
      { status: 422 }
    );
  }

  return NextResponse.json(result);
}