# CareerLens

Resume-to-job match analyzer. Paste a resume and a job description to get a match score, a skill gap analysis, and prioritized next steps. The analysis is explainable: every number comes from a documented algorithm, not a black box.

**Live demo:** https://careerlens-orpin.vercel.app/

## Features

- Skill extraction from both texts using a dictionary of about 110 skills with aliases ("JS", "Node", "k8s")
- Match score from 0 to 100 = 70% weighted skill coverage + 30% TF-IDF cosine similarity, with the breakdown shown
- Matched, missing and extra skills, with missing skills ranked by how often the job mentions them
- Coverage-by-category chart
- Rule-based recommendations with priorities
- Analysis history saved in the browser (localStorage), with view and delete
- Report download (Markdown) and print to PDF
- Input validation on the client and the server, loading and empty states, toasts, responsive layout

## How the score works

```
skillCoverage = weighted matched skills / weighted skills the job requires
                (weight = number of job mentions, capped at 3)
score         = 0.7 x skillCoverage + 0.3 x tfidfCosine(resume, job)
```

Skills are found with whole-word regular expressions, matching the longest alias first and masking matched text so "Tailwind CSS" is not also counted as "CSS". Text similarity uses TF-IDF vectors and cosine similarity, implemented from scratch with no NLP libraries.

## Tech stack

Next.js (App Router), React, TypeScript, Tailwind CSS, Recharts, Lucide icons, Sonner. Backend: a Next.js API route (`POST /api/analyze`). Hosting: Vercel.

## Project structure

```
src/app/            pages (landing, analyze, history) and the API route
src/components/     UI components (score ring, chart, chips, dashboard)
src/lib/            skills dictionary, NLP engine, scoring, storage, report
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. No environment variables are needed.

## Limitations

- Only skills in the built-in dictionary are detected, so the score is guidance, not a verdict.
- Matching is keyword-based. It does not understand context, seniority or synonyms outside the alias list.
- Text similarity between two documents is a weak signal, which is why it carries only 30% of the score.
- History is stored in the browser only, so it is not shared across devices.

## Future improvements

- PDF resume upload
- LLM-powered suggestions with the current engine as fallback
- User accounts and MongoDB storage
- Larger skill dictionary and embeddings-based similarity