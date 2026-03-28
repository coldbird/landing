"use client";

import { useState, useTransition } from "react";
import { checkDeliverabilityScore, type DeliverabilityResult } from "@/app/actions/tools";
import { Gauge, Loader2, CheckCircle2, XCircle, AlertTriangle, Shield } from "lucide-react";

const GRADE_COLORS: Record<string, { bg: string; text: string; ring: string }> = {
  A: { bg: "bg-green-100", text: "text-green-700", ring: "ring-green-300" },
  B: { bg: "bg-green-50", text: "text-green-600", ring: "ring-green-200" },
  C: { bg: "bg-yellow-50", text: "text-yellow-700", ring: "ring-yellow-200" },
  D: { bg: "bg-orange-50", text: "text-orange-700", ring: "ring-orange-200" },
  F: { bg: "bg-red-50", text: "text-red-700", ring: "ring-red-300" },
};

const STATUS_ICON: Record<string, React.JSX.Element> = {
  pass: <CheckCircle2 size={16} className="text-green-500" />,
  warn: <AlertTriangle size={16} className="text-yellow-500" />,
  fail: <XCircle size={16} className="text-red-500" />,
};

const STATUS_COLOR: Record<string, string> = {
  pass: "border-green-200 bg-green-50/50",
  warn: "border-yellow-200 bg-yellow-50/50",
  fail: "border-red-200 bg-red-50/50",
};

export function EmailDeliverabilityScore(): React.JSX.Element {
  const [domain, setDomain] = useState("");
  const [result, setResult] = useState<DeliverabilityResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleCheck = (): void => {
    const trimmed = domain.trim();
    if (!trimmed || trimmed.length < 3) return;
    setError(null);
    startTransition(async () => {
      try {
        const res = await checkDeliverabilityScore(trimmed);
        setResult(res);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to check domain");
      }
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === "Enter") handleCheck();
  };

  const grade = result ? GRADE_COLORS[result.grade] ?? GRADE_COLORS["F"] : null;

  return (
    <div className="mx-auto max-w-4xl">
      {/* Info */}
      <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-text-primary">Real DNS checks:</strong> We query live DNS records for your
          domain — SPF, DKIM (6 common selectors), DMARC, MX, MTA-STS, BIMI, and A records — then calculate
          a 0-100 deliverability score with actionable fixes.
        </p>
      </div>

      {/* Input */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <label className="mb-2 block text-sm font-medium text-text-primary">Your sending domain</label>
        <div className="flex gap-3">
          <input
            type="text"
            value={domain}
            onChange={(e) => { setDomain(e.target.value); setResult(null); }}
            onKeyDown={handleKeyDown}
            placeholder="e.g. outreach.yourcompany.com"
            className="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <button
            onClick={handleCheck}
            disabled={isPending || domain.trim().length < 3}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? <Loader2 size={16} className="animate-spin" /> : <Gauge size={16} />}
            {isPending ? "Checking..." : "Check Score"}
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Results */}
      {result && grade && (
        <div className="space-y-6">
          {/* Score Hero */}
          <div className="flex flex-col items-center gap-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm sm:flex-row sm:items-start">
            <div
              className={`flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full ring-4 ${grade.bg} ${grade.ring}`}
            >
              <span className={`text-4xl font-bold ${grade.text}`}>{result.grade}</span>
              <span className={`text-sm font-medium ${grade.text}`}>{result.totalScore}/{result.maxScore}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-text-primary">{result.domain}</h3>
              <p className="mt-1 text-sm text-text-secondary">
                {result.grade === "A" && "Excellent! Your domain authentication is fully configured."}
                {result.grade === "B" && "Good setup with room for improvement on a few checks."}
                {result.grade === "C" && "Moderate — several authentication records are missing or weak."}
                {result.grade === "D" && "Poor — critical records are missing. Deliverability is at risk."}
                {result.grade === "F" && "Critical — your domain lacks essential email authentication. Emails will likely land in spam."}
              </p>
              {/* Score bar */}
              <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className={`h-full rounded-full transition-all ${
                    result.totalScore >= 80 ? "bg-green-500" :
                    result.totalScore >= 60 ? "bg-yellow-500" :
                    result.totalScore >= 40 ? "bg-orange-500" : "bg-red-500"
                  }`}
                  style={{ width: `${(result.totalScore / result.maxScore) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Check Breakdown */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-text-primary">DNS Check Breakdown</h3>
            {result.checks.map((check) => (
              <div
                key={check.name}
                className={`rounded-xl border p-4 ${STATUS_COLOR[check.status]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {STATUS_ICON[check.status]}
                    <div>
                      <p className="font-medium text-text-primary">{check.name}</p>
                      <p className="mt-0.5 text-sm text-text-secondary">{check.detail}</p>
                      {check.fix && (
                        <p className="mt-1.5 text-xs text-text-muted">
                          <strong>Fix:</strong> {check.fix}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-text-primary">
                    {check.score}/{check.maxScore}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-text-muted">
            <Shield size={12} />
            <span>Live DNS queries via Google Public DNS. Results cached for 5 minutes.</span>
          </div>
        </div>
      )}
    </div>
  );
}
