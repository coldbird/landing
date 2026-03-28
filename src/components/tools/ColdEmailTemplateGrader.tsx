"use client";

import { useState, useTransition } from "react";
import { gradeEmailTemplate, type EmailGradeResult } from "@/app/actions/tools";
import { Sparkles, Loader2, BookOpen, Clock, BarChart3, Type } from "lucide-react";

const SAMPLE_SUBJECT = "quick question about {{company}}";
const SAMPLE_BODY = `Hi {{firstName}},

I saw your post on LinkedIn about scaling outbound — loved the take on reply rates.

We help B2B teams like {{company}} keep cold emails out of spam by provisioning isolated mailboxes with dedicated IPs and auto-configured DNS.

Would you be open to a 15-min chat this week to see if it's a fit?

Best,
Alex`;

function statusColor(status: "good" | "ok" | "poor"): string {
  if (status === "good") return "text-green-600 bg-green-50 border-green-200";
  if (status === "ok") return "text-yellow-600 bg-yellow-50 border-yellow-200";
  return "text-red-600 bg-red-50 border-red-200";
}

function gradeColor(grade: string): string {
  if (grade === "A") return "text-green-600";
  if (grade === "B") return "text-blue-600";
  if (grade === "C") return "text-yellow-600";
  return "text-red-600";
}

function gradeBg(grade: string): string {
  if (grade === "A") return "bg-green-100";
  if (grade === "B") return "bg-blue-100";
  if (grade === "C") return "bg-yellow-100";
  return "bg-red-100";
}

export function ColdEmailTemplateGrader(): React.JSX.Element {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [result, setResult] = useState<EmailGradeResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleGrade = (): void => {
    if (body.trim().length < 10) return;
    setError(null);
    startTransition(async () => {
      try {
        const res = await gradeEmailTemplate(body, subject);
        setResult(res);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to grade email");
      }
    });
  };

  const loadSample = (): void => {
    setSubject(SAMPLE_SUBJECT);
    setBody(SAMPLE_BODY);
    setResult(null);
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Input */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-text-primary">Your Cold Email</h3>
          <button onClick={loadSample} className="text-xs font-medium text-brand hover:text-brand-dark">
            Load sample
          </button>
        </div>

        <div className="mb-4">
          <label htmlFor="grader-subject" className="mb-1.5 block text-sm font-medium text-text-secondary">
            Subject Line
          </label>
          <input
            id="grader-subject"
            type="text"
            value={subject}
            onChange={(e) => { setSubject(e.target.value); setResult(null); }}
            placeholder="quick question about {{company}}"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="grader-body" className="mb-1.5 block text-sm font-medium text-text-secondary">
            Email Body
          </label>
          <textarea
            id="grader-body"
            value={body}
            onChange={(e) => { setBody(e.target.value); setResult(null); }}
            placeholder={"Hi {{firstName}},\n\nI saw your post about..."}
            rows={8}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <button
          onClick={handleGrade}
          disabled={isPending || body.trim().length < 10}
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
          {isPending ? "Grading..." : "Grade My Email"}
        </button>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="space-y-6">
          {/* Overall Score */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
            <div className={`mx-auto mb-3 inline-flex h-24 w-24 items-center justify-center rounded-full ${gradeBg(result.overallGrade)}`}>
              <span className={`text-4xl font-bold ${gradeColor(result.overallGrade)}`}>
                {result.overallGrade}
              </span>
            </div>
            <p className={`text-lg font-bold ${gradeColor(result.overallGrade)}`}>
              {result.overallScore}/100
            </p>
            <div className="mt-3 flex items-center justify-center gap-6 text-sm text-text-muted">
              <span className="flex items-center gap-1"><Type size={14} /> {result.wordCount} words</span>
              <span className="flex items-center gap-1"><BookOpen size={14} /> {result.readingLevel}</span>
              <span className="flex items-center gap-1"><Clock size={14} /> {result.estimatedReadTime} read</span>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="grid gap-4 sm:grid-cols-2">
            {result.categories.map((cat) => (
              <div key={cat.name} className={`rounded-xl border p-4 ${statusColor(cat.status)}`}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold">{cat.name}</span>
                  <span className="text-sm font-bold">{cat.score}/{cat.maxScore}</span>
                </div>
                {/* Score bar */}
                <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-white/60">
                  <div
                    className={`h-full rounded-full ${cat.status === "good" ? "bg-green-500" : cat.status === "ok" ? "bg-yellow-500" : "bg-red-500"}`}
                    style={{ width: `${(cat.score / cat.maxScore) * 100}%` }}
                  />
                </div>
                <p className="text-xs">{cat.feedback}</p>
                {cat.tip && (
                  <p className="mt-1.5 rounded bg-white/70 px-2 py-1 text-xs font-medium">
                    💡 {cat.tip}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="flex items-center justify-center gap-2 text-xs text-text-muted">
            <BarChart3 size={12} />
            <span>Scored server-side across 7 dimensions. Results are heuristic — not a guarantee of inbox placement.</span>
          </div>
        </div>
      )}
    </div>
  );
}
