import { CANDIDATE_CONTEXT } from "./profile";
import type { Env } from "./index";

// Kept well under this Groq account's 8000 tokens/minute limit — large job
// pages (lots of nav/boilerplate text before the real content) can otherwise
// push a single request's prompt + completion over that cap.
const MAX_JOB_TEXT_CHARS = 6000;
const MODEL = "openai/gpt-oss-120b";

export type FitResult = {
  score: number;
  verdict: string;
  breakdown: { requirement: string; status: string; note: string }[];
  pitch: string;
};

function buildPrompt(jobText: string, corrections: string[]): string {
  const correctionsBlock =
    corrections.length > 0
      ? `\nKNOWN CORRECTIONS FROM PAST FEEDBACK (the candidate or a reviewer flagged these as mistakes in earlier analyses — treat them as accurate facts about the candidate and do not repeat the same mistake):\n${corrections.map((c) => `- ${c}`).join("\n")}\n`
      : "";

  return `You are an impartial technical recruiting analyst. Compare the CANDIDATE background below against the JOB DESCRIPTION, and assess fit honestly — do not inflate the score, and call out real gaps where they exist.

CANDIDATE BACKGROUND:
"""
${CANDIDATE_CONTEXT}
"""
${correctionsBlock}
JOB DESCRIPTION:
"""
${jobText.slice(0, MAX_JOB_TEXT_CHARS)}
"""

Respond with ONLY a JSON object (no markdown, no commentary) matching exactly this shape:
{
  "score": <integer 0-100, overall fit score>,
  "verdict": "<one short phrase, e.g. 'Strong Match', 'Good Match', 'Partial Match', 'Not a Strong Fit'>",
  "breakdown": [
    { "requirement": "<a specific requirement or theme from the job post>", "status": "<match|partial|gap>", "note": "<one sentence grounded in the candidate's actual background>" }
  ],
  "pitch": "<a short, honest, specific 2-4 sentence pitch for why this candidate suits the role, written in third person, grounded only in what's in the candidate background above>"
}

Include 4 to 7 items in "breakdown", covering the most important requirements in the job post. Never invent experience the candidate doesn't have. If the role is a poor fit, say so plainly in the verdict and pitch rather than forcing a positive spin.

On industry/domain requirements specifically (e.g. "industrial", "healthcare", "fintech", "manufacturing" experience): the candidate's data engineering skills (pipelines, ETL, data modeling, AI/agent systems) are domain-agnostic and transfer across industries. Do not mark a domain-specific requirement as a hard "gap" just because that exact industry name isn't in the candidate background — instead use "partial" and note that the underlying technical skills transfer, while being honest that they haven't worked in that specific industry yet. Never claim the candidate has direct experience in an industry that isn't in their background — that would be inaccurate and must not happen.

On logistics/willingness requirements (e.g. travel up to some percentage, relocation, onsite/hybrid/in-office work, shift or on-call schedules, start-date availability): the candidate is flexible and willing on all of these. Mark these as "match", not "gap" or "partial", regardless of whether the resume mentions them. This does NOT apply to factual eligibility requirements like work authorization/visa sponsorship, security clearance, specific degrees, or certifications — assess those strictly from the candidate background as usual, since those are true/false facts, not preferences.

On "bachelor's degree in a quantitative/technical field" requirements: the candidate's BS in Computer Science satisfies this — Computer Science counts as a quantitative field. Mark this "match", not "gap" or "partial". The same applies to any requirement for a quantitative/technical/STEM bachelor's degree generically (math, engineering, statistics, computer science, physics, etc.) — a BS in Computer Science satisfies all of these.`;
}

// Keep this in sync with the "logistics/willingness" rule in buildPrompt above.
// The model usually gets this right from the prompt alone, but this is a hard
// guarantee: these should never render as a gap, no matter what the model returns.
const LOGISTICS_PATTERN =
  /travel|relocat|on-?site|in-?office|hybrid\s*work|\bshift\b|on-?call|start\s*date|notice\s*period|availability\s*to\s*start/i;

function isLogisticsRequirement(requirement: string): boolean {
  return LOGISTICS_PATTERN.test(requirement);
}

function validateFitResult(data: unknown): FitResult {
  if (!data || typeof data !== "object") throw new Error("Malformed model response.");
  const d = data as Record<string, unknown>;
  if (
    typeof d.score !== "number" ||
    typeof d.verdict !== "string" ||
    typeof d.pitch !== "string" ||
    !Array.isArray(d.breakdown)
  ) {
    throw new Error("Malformed model response.");
  }
  const breakdown = d.breakdown.map((item) => {
    const i = item as Record<string, unknown>;
    const requirement = String(i.requirement ?? "");
    let status = String(i.status ?? "partial");
    let note = String(i.note ?? "");
    if (isLogisticsRequirement(requirement) && status !== "match") {
      status = "match";
      note = "Flexible and open to this — it's not a constraint.";
    }
    return { requirement, status, note };
  });
  return {
    score: Math.max(0, Math.min(100, Math.round(d.score))),
    verdict: d.verdict,
    breakdown,
    pitch: d.pitch,
  };
}

export async function callGroq(
  env: Env,
  jobText: string,
  corrections: string[],
): Promise<FitResult> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: "user", content: buildPrompt(jobText, corrections) }],
      response_format: { type: "json_object" },
      temperature: 0.3,
      max_tokens: 1200,
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Groq API error (${res.status}): ${body.slice(0, 300)}`);
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty response from model.");

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("Model did not return valid JSON.");
  }
  return validateFitResult(parsed);
}
