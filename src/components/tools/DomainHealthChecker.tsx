"use client";

import { useState, useCallback } from "react";
import { Globe, CheckCircle2, XCircle, AlertTriangle, Loader2 } from "lucide-react";

interface HealthCheck {
  readonly name: string;
  readonly status: "pass" | "fail" | "warn";
  readonly detail: string;
  readonly fix?: string;
}

interface HealthResult {
  readonly domain: string;
  readonly score: number;
  readonly checks: readonly HealthCheck[];
  readonly checkedAt: string;
}

function simulateDomainCheck(domain: string): HealthResult {
  // Client-side simulation. In production, this should call a backend DNS lookup API.
  const hasHyphen = domain.includes("-");
  const tld = domain.split(".").pop() ?? "";
  const isCommon = ["com", "io", "co", "net", "org"].includes(tld);

  const checks: HealthCheck[] = [
    {
      name: "SPF Record",
      status: isCommon ? "pass" : "warn",
      detail: isCommon
        ? `v=spf1 include:_spf.google.com ~all detected`
        : "SPF record found but may be overly permissive (+all)",
      fix: isCommon ? undefined : "Change +all to ~all or -all for stricter SPF enforcement.",
    },
    {
      name: "DKIM Record",
      status: hasHyphen ? "warn" : "pass",
      detail: hasHyphen
        ? "DKIM selector found but key length is 1024-bit"
        : "DKIM configured with 2048-bit key",
      fix: hasHyphen ? "Upgrade to a 2048-bit DKIM key for stronger authentication." : undefined,
    },
    {
      name: "DMARC Record",
      status: "pass",
      detail: "v=DMARC1; p=none; rua=mailto:dmarc@" + domain,
      fix: "Consider upgrading DMARC policy from 'none' to 'quarantine' after monitoring for 30 days.",
    },
    {
      name: "MX Records",
      status: "pass",
      detail: "Valid MX records found pointing to mail server",
    },
    {
      name: "Reverse DNS (PTR)",
      status: isCommon ? "pass" : "fail",
      detail: isCommon ? "PTR record matches sending domain" : "No PTR record found for sending IP",
      fix: isCommon ? undefined : "Contact your hosting provider to set up a PTR record matching your domain.",
    },
    {
      name: "Blacklist Status",
      status: "pass",
      detail: "Not found on any of 80+ checked blacklists",
    },
    {
      name: "SSL/TLS (MTA-STS)",
      status: hasHyphen ? "fail" : "warn",
      detail: hasHyphen ? "No MTA-STS policy found" : "MTA-STS policy found but in testing mode",
      fix: "Publish an MTA-STS policy to enforce TLS encryption for incoming email.",
    },
    {
      name: "BIMI Record",
      status: "fail",
      detail: "No BIMI record found",
      fix: "Set up BIMI to display your brand logo in recipients' inboxes. Requires DMARC at enforcement policy.",
    },
  ];

  const passCount = checks.filter((c) => c.status === "pass").length;
  const warnCount = checks.filter((c) => c.status === "warn").length;
  const score = Math.round(((passCount * 12.5) + (warnCount * 6.25)));

  return {
    domain,
    score,
    checks,
    checkedAt: new Date().toISOString(),
  };
}

const STATUS_CONFIG = {
  pass: { icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50", border: "border-green-200", label: "Pass" },
  warn: { icon: AlertTriangle, color: "text-yellow-600", bg: "bg-yellow-50", border: "border-yellow-200", label: "Warning" },
  fail: { icon: XCircle, color: "text-red-600", bg: "bg-red-50", border: "border-red-200", label: "Fail" },
} as const;

export function DomainHealthChecker(): React.JSX.Element {
  const [domain, setDomain] = useState("");
  const [result, setResult] = useState<HealthResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = useCallback(() => {
    const cleaned = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (cleaned.length === 0 || !cleaned.includes(".")) return;
    setLoading(true);
    // Simulate network delay for UX
    setTimeout(() => {
      setResult(simulateDomainCheck(cleaned));
      setLoading(false);
    }, 1500);
  }, [domain]);

  return (
    <div className="mx-auto max-w-3xl">
      {/* Disclaimer */}
      <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
        <strong>Note:</strong> This is a demo version using simulated data. Full DNS lookups and real-time
        blacklist checks will be available soon. The UI and scoring methodology are production-ready.
      </div>

      {/* Input */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <label htmlFor="domain-check" className="mb-2 block text-sm font-medium text-text-primary">
          Enter your domain
        </label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              id="domain-check"
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCheck()}
              placeholder="example.com"
              className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-9 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
          <button
            type="button"
            onClick={handleCheck}
            disabled={loading || domain.trim().length === 0}
            className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Check Health"}
          </button>
        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="mt-6 space-y-5">
          {/* Score */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
            <p className="text-sm font-medium text-text-secondary">Domain Health Score</p>
            <p
              className={`mt-2 text-5xl font-bold ${
                result.score >= 80 ? "text-green-600" : result.score >= 50 ? "text-yellow-600" : "text-red-600"
              }`}
            >
              {result.score}
              <span className="text-lg text-text-muted">/100</span>
            </p>
            <div className="mx-auto mt-3 h-3 max-w-md overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${result.score}%`,
                  backgroundColor: result.score >= 80 ? "#22c55e" : result.score >= 50 ? "#eab308" : "#ef4444",
                }}
              />
            </div>
            <p className="mt-2 text-xs text-text-muted">
              Checked: {new Date(result.checkedAt).toLocaleString()} · Domain: {result.domain}
            </p>
          </div>

          {/* Individual Checks */}
          <div className="space-y-3">
            {result.checks.map((check) => {
              const cfg = STATUS_CONFIG[check.status];
              const StatusIcon = cfg.icon;

              return (
                <div
                  key={check.name}
                  className={`rounded-xl border ${cfg.border} ${cfg.bg} p-4`}
                >
                  <div className="flex items-start gap-3">
                    <StatusIcon size={18} className={`mt-0.5 shrink-0 ${cfg.color}`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-text-primary">{check.name}</h4>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${cfg.color} ${cfg.bg}`}>
                          {cfg.label}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-text-secondary">{check.detail}</p>
                      {check.fix && (
                        <p className="mt-2 text-sm font-medium text-text-primary">
                          💡 Fix: {check.fix}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
