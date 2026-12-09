import { useEffect, useState } from "react";
import {
  X,
  Link2,
  FileText,
  Loader2,
  CheckCircle2,
  MinusCircle,
  XCircle,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Send,
  Mail,
  Phone,
} from "lucide-react";
import { FIT_ANALYZER_URL } from "../config";
import { profile } from "../data/resume";
import { gmailComposeUrl } from "../lib/links";

const FEEDBACK_URL = FIT_ANALYZER_URL.replace(/\/analyze$/, "/feedback");

type BreakdownItem = { requirement: string; status: string; note: string };
type FitResult = {
  score: number;
  verdict: string;
  breakdown: BreakdownItem[];
  pitch: string;
  searchId: number | null;
};

function scoreColor(score: number) {
  if (score >= 75) return "text-emerald-500";
  if (score >= 50) return "text-amber-500";
  return "text-rose-500";
}

function StatusIcon({ status }: { status: string }) {
  if (status === "match") return <CheckCircle2 size={16} className="flex-none text-emerald-500" />;
  if (status === "gap") return <XCircle size={16} className="flex-none text-rose-500" />;
  return <MinusCircle size={16} className="flex-none text-amber-500" />;
}

export default function RecruiterModal({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<"text" | "url">("text");
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FitResult | null>(null);
  const [feedbackState, setFeedbackState] = useState<"idle" | "correcting" | "sent">("idle");
  const [correction, setCorrection] = useState("");
  const [rateLimited, setRateLimited] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const canSubmit = value.trim().length > 0 && !loading && !rateLimited;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(FIT_ANALYZER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "text" ? { jobText: value } : { jobUrl: value }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 429) setRateLimited(true);
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setResult(data as FitResult);
    } catch (e) {
      const message = e instanceof Error ? e.message : "";
      if (/fetch|network|load failed/i.test(message) || !message) {
        setError("Couldn't reach the analysis service. Please try again in a moment.");
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setValue("");
    setFeedbackState("idle");
    setCorrection("");
  };

  const sendFeedback = async (rating: "accurate" | "inaccurate", comment?: string) => {
    if (result?.searchId == null) {
      setFeedbackState("sent");
      return;
    }
    try {
      await fetch(FEEDBACK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ searchId: result.searchId, rating, comment }),
      });
    } catch {
      // Feedback is best-effort; don't bother the user if it fails.
    }
    setFeedbackState("sent");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-none items-start justify-between border-b border-slate-100 p-6 pb-4 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-1.5 text-accent-600 dark:text-accent-400">
              <Sparkles size={16} />
              <span className="text-xs font-semibold uppercase tracking-wide">For Recruiters & Collaborators</span>
            </div>
            <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              How well do I fit your role?
            </h3>
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
          >
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto p-6 pt-4">
        {!result && (
          <>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Paste a job description or a link to one, and get an AI-generated breakdown of how my
              background matches.
            </p>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setMode("text")}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  mode === "text"
                    ? "bg-accent-600 text-white"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                <FileText size={13} /> Paste Description
              </button>
              <button
                onClick={() => setMode("url")}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  mode === "url"
                    ? "bg-accent-600 text-white"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                <Link2 size={13} /> Paste URL
              </button>
            </div>

            <div className="mt-3">
              {mode === "text" ? (
                <textarea
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Paste the full job description here..."
                  rows={6}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none ring-accent-500/30 focus:ring-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              ) : (
                <input
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="https://company.com/careers/job-123"
                  type="url"
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none ring-accent-500/30 focus:ring-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              )}
            </div>

            {error && (
              <p className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                {error}
              </p>
            )}

            {(error || rateLimited) && (
              <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm dark:border-amber-500/30 dark:bg-amber-500/10">
                <p className="text-amber-800 dark:text-amber-300">
                  Tool acting up? Don't let that stop you — reach me directly and I'll get back to you.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <a
                    href={gmailComposeUrl(
                      profile.email,
                      "Tried your fit-analyzer tool",
                      `Hi Somasekhar,\n\nI tried using the fit-analyzer tool on your site, but ${
                        rateLimited ? "it hit a usage limit" : "it ran into an error"
                      }.\n\n${value.trim() ? `Here's what I was checking:\n${value.trim()}\n\n` : ""}Wanted to connect anyway.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-700"
                  >
                    <Mail size={13} /> Email me
                  </a>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 px-3 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-500/40 dark:text-amber-300 dark:hover:bg-amber-500/10"
                  >
                    <Phone size={13} /> Call / text me
                  </a>
                </div>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={!canSubmit}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-accent-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Analyzing...
                </>
              ) : rateLimited ? (
                "Limit reached — try again later"
              ) : (
                "Analyze Fit"
              )}
            </button>
            <p className="mt-2 text-center text-[11px] text-slate-400 dark:text-slate-500">
              Submissions may be stored anonymized to improve future results.
            </p>
          </>
        )}

        {result && (
          <div className="mt-4">
            <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <div className={`text-4xl font-extrabold ${scoreColor(result.score)}`}>
                {result.score}
                <span className="text-lg text-slate-400 dark:text-slate-500">/100</span>
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{result.verdict}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">AI-generated fit score</p>
              </div>
            </div>

            <ul className="mt-4 space-y-2.5">
              {result.breakdown.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <StatusIcon status={item.status} />
                  <div>
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {item.requirement}
                    </span>
                    <p className="text-slate-500 dark:text-slate-400">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>

            <blockquote className="mt-4 rounded-xl border-l-4 border-accent-500 bg-accent-50 p-4 text-sm italic text-slate-700 dark:bg-accent-500/10 dark:text-slate-300">
              "{result.pitch}"
            </blockquote>

            <div className="mt-4 rounded-xl border border-accent-200 bg-accent-50 p-3 text-center dark:border-accent-500/20 dark:bg-accent-500/10">
              <p className="text-sm font-medium text-accent-800 dark:text-accent-300">
                Like what you see? Let's talk directly.
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                <a
                  href={gmailComposeUrl(
                    profile.email,
                    "Let's talk — saw my fit score on your site",
                    `Hi Somasekhar,\n\nI ran your fit-analyzer tool and scored ${result.score}/100 (${result.verdict}). I'd like to connect about an opportunity.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-accent-700"
                >
                  <Mail size={13} /> Email me
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent-300 px-3 py-1.5 text-xs font-semibold text-accent-800 transition hover:bg-accent-100 dark:border-accent-500/40 dark:text-accent-300 dark:hover:bg-accent-500/10"
                >
                  <Phone size={13} /> Call / text me
                </a>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
              {feedbackState === "sent" && (
                <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                  Thanks for the feedback — it helps future analyses.
                </p>
              )}
              {feedbackState === "idle" && (
                <div className="flex items-center justify-center gap-3">
                  <span className="text-sm text-slate-500 dark:text-slate-400">Was this accurate?</span>
                  <button
                    onClick={() => sendFeedback("accurate")}
                    aria-label="Accurate"
                    className="rounded-full p-2 text-slate-400 transition hover:bg-emerald-100 hover:text-emerald-600 dark:hover:bg-emerald-500/10"
                  >
                    <ThumbsUp size={16} />
                  </button>
                  <button
                    onClick={() => setFeedbackState("correcting")}
                    aria-label="Not accurate"
                    className="rounded-full p-2 text-slate-400 transition hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-500/10"
                  >
                    <ThumbsDown size={16} />
                  </button>
                </div>
              )}
              {feedbackState === "correcting" && (
                <div>
                  <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                    What did it get wrong? (optional)
                  </p>
                  <div className="mt-2 flex gap-2">
                    <input
                      value={correction}
                      onChange={(e) => setCorrection(e.target.value)}
                      placeholder="e.g. I do have Kubernetes experience"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-800 outline-none ring-accent-500/30 focus:ring-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <button
                      onClick={() => sendFeedback("inaccurate", correction.trim() || undefined)}
                      aria-label="Submit correction"
                      className="flex-none rounded-lg bg-accent-600 px-3 py-1.5 text-white transition hover:bg-accent-700"
                    >
                      <Send size={15} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={reset}
              className="mt-4 w-full rounded-full border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-accent-400 hover:text-accent-600 dark:border-slate-700 dark:text-slate-200"
            >
              Analyze another role
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
