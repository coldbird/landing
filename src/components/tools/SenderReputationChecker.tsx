"use client";

import { useState } from "react";
import { Search, ShieldCheck, ShieldAlert, ShieldX, AlertTriangle, ExternalLink } from "lucide-react";

type Rating = "good" | "medium" | "bad" | "unknown";

interface ReputationSource {
  readonly name: string;
  readonly category: string;
  readonly rating: Rating;
  readonly score: string;
  readonly detail: string;
  readonly url?: string;
}

function simulateReputation(domain: string): readonly ReputationSource[] {
  // Deterministic pseudo-random from domain string
  let hash = 0;
  for (let i = 0; i < domain.length; i++) {
    hash = ((hash << 5) - hash + domain.charCodeAt(i)) | 0;
  }
  const seed = Math.abs(hash);

  const pick = (index: number, options: readonly Rating[]): Rating =>
    options[((seed >> index) + index) % options.length];

  const scoreFor = (rating: Rating): string => {
    if (rating === "good") return `${80 + (seed % 20)}/100`;
    if (rating === "medium") return `${50 + (seed % 30)}/100`;
    if (rating === "bad") return `${10 + (seed % 35)}/100`;
    return "N/A";
  };

  const sources: ReputationSource[] = [
    {
      name: "Google Postmaster Tools",
      category: "Inbox Provider",
      rating: pick(0, ["good", "good", "medium", "bad"]),
      score: "",
      detail: "",
      url: "https://postmaster.google.com",
    },
    {
      name: "Microsoft SNDS",
      category: "Inbox Provider",
      rating: pick(1, ["good", "medium", "good", "bad"]),
      score: "",
      detail: "",
      url: "https://sendersupport.olc.protection.outlook.com/snds/",
    },
    {
      name: "Talos Intelligence (Cisco)",
      category: "Threat Intelligence",
      rating: pick(2, ["good", "good", "medium", "medium"]),
      score: "",
      detail: "",
      url: "https://talosintelligence.com",
    },
    {
      name: "SenderScore (Validity)",
      category: "Sender Reputation",
      rating: pick(3, ["good", "medium", "good", "medium"]),
      score: "",
      detail: "",
      url: "https://senderscore.org",
    },
    {
      name: "Barracuda Reputation",
      category: "Blacklist",
      rating: pick(4, ["good", "good", "good", "medium"]),
      score: "",
      detail: "",
      url: "https://www.barracudacentral.org/lookups",
    },
    {
      name: "Mail-Tester",
      category: "Deliverability",
      rating: pick(5, ["good", "good", "medium", "bad"]),
      score: "",
      detail: "",
    },
    {
      name: "MX Toolbox Reputation",
      category: "DNS & Reputation",
      rating: pick(6, ["good", "medium", "good", "medium"]),
      score: "",
      detail: "",
      url: "https://mxtoolbox.com",
    },
  ];

  return sources.map((s) => ({
    ...s,
    score: scoreFor(s.rating),
    detail:
      s.rating === "good"
        ? "No issues detected. Reputation is healthy."
        : s.rating === "medium"
          ? "Some signals suggest room for improvement. Monitor closely."
          : s.rating === "bad"
            ? "Poor reputation detected. Immediate action recommended."
            : "Unable to retrieve data for this domain.",
  }));
}

function ratingConfig(rating: Rating): { icon: React.ReactNode; color: string; bg: string; label: string } {
  switch (rating) {
    case "good":
      return { icon: <ShieldCheck size={18} />, color: "text-green-600", bg: "bg-green-50 border-green-200", label: "Good" };
    case "medium":
      return { icon: <ShieldAlert size={18} />, color: "text-yellow-600", bg: "bg-yellow-50 border-yellow-200", label: "Medium" };
    case "bad":
      return { icon: <ShieldX size={18} />, color: "text-red-600", bg: "bg-red-50 border-red-200", label: "Poor" };
    default:
      return { icon: <AlertTriangle size={18} />, color: "text-gray-400", bg: "bg-gray-50 border-gray-200", label: "Unknown" };
  }
}

export function SenderReputationChecker(): React.JSX.Element {
  const [domain, setDomain] = useState("");
  const [results, setResults] = useState<readonly ReputationSource[] | null>(null);
  const [checkedDomain, setCheckedDomain] = useState("");

  const handleCheck = (): void => {
    const cleaned = domain.trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "").toLowerCase();
    if (cleaned.length < 3 || !cleaned.includes(".")) return;
    setResults(simulateReputation(cleaned));
    setCheckedDomain(cleaned);
  };

  const overallScore = results
    ? Math.round(
        results.reduce((acc, r) => {
          if (r.rating === "good") return acc + 100;
          if (r.rating === "medium") return acc + 60;
          if (r.rating === "bad") return acc + 20;
          return acc + 50;
        }, 0) / results.length,
      )
    : 0;

  return (
    <div className="mx-auto max-w-4xl">
      {/* Demo Notice */}
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          <strong>Demo Mode:</strong> This tool displays simulated reputation data for demonstration purposes.
          For real-time reputation checks, use the linked tools below each source or connect your Google Postmaster
          account.
        </p>
      </div>

      {/* Input */}
      <div className="mb-8">
        <label htmlFor="rep-domain" className="mb-1.5 block text-sm font-medium text-text-primary">
          Domain or IP address
        </label>
        <div className="flex gap-3">
          <input
            id="rep-domain"
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCheck()}
            placeholder="example.com"
            className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <button
            onClick={handleCheck}
            disabled={domain.trim().length < 3}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Search size={16} />
            Check
          </button>
        </div>
      </div>

      {results && (
        <div className="space-y-6">
          {/* Overall Score */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
            <p className="mb-1 text-sm text-text-muted">Overall Reputation for</p>
            <p className="mb-3 text-lg font-bold text-text-primary">{checkedDomain}</p>
            <div className={`mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full ${overallScore >= 80 ? "bg-green-100" : overallScore >= 50 ? "bg-yellow-100" : "bg-red-100"}`}>
              <span className={`text-3xl font-bold ${overallScore >= 80 ? "text-green-600" : overallScore >= 50 ? "text-yellow-600" : "text-red-600"}`}>
                {overallScore}
              </span>
            </div>
            <p className="mt-2 text-sm text-text-secondary">
              {overallScore >= 80 ? "Healthy — no major issues detected" : overallScore >= 50 ? "Fair — some areas need attention" : "Poor — immediate remediation recommended"}
            </p>
          </div>

          {/* Per-Source Results */}
          <div className="grid gap-4 sm:grid-cols-2">
            {results.map((r) => {
              const cfg = ratingConfig(r.rating);
              return (
                <div key={r.name} className={`rounded-xl border p-4 ${cfg.bg}`}>
                  <div className="mb-2 flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{r.name}</p>
                      <p className="text-xs text-text-muted">{r.category}</p>
                    </div>
                    <div className={`flex items-center gap-1 ${cfg.color}`}>
                      {cfg.icon}
                      <span className="text-xs font-semibold">{cfg.label}</span>
                    </div>
                  </div>
                  <p className={`mb-1 text-lg font-bold ${cfg.color}`}>{r.score}</p>
                  <p className="text-xs text-text-secondary">{r.detail}</p>
                  {r.url && (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand hover:text-brand-dark"
                    >
                      Check live <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* Recommendations */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-lg font-semibold text-text-primary">Improvement Tips</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li className="flex gap-2">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-green-500" />
                <span>Set up SPF, DKIM, and DMARC records for all sending domains</span>
              </li>
              <li className="flex gap-2">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-green-500" />
                <span>Warm up new mailboxes gradually over 14–28 days</span>
              </li>
              <li className="flex gap-2">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-green-500" />
                <span>Keep daily sending volume under 30 emails per mailbox</span>
              </li>
              <li className="flex gap-2">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-green-500" />
                <span>Monitor Google Postmaster Tools weekly for reputation changes</span>
              </li>
              <li className="flex gap-2">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-green-500" />
                <span>Use domain isolation (1 mailbox : 1 domain : 1 IP) to prevent cross-contamination</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
