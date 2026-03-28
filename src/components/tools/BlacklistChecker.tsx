"use client";

import { useState, useCallback } from "react";
import { Globe, CheckCircle2, XCircle, Loader2, Shield } from "lucide-react";

interface BlacklistEntry {
  readonly name: string;
  readonly listed: boolean;
  readonly category: string;
}

interface BlacklistResult {
  readonly query: string;
  readonly totalChecked: number;
  readonly listedCount: number;
  readonly cleanCount: number;
  readonly entries: readonly BlacklistEntry[];
}

const BLACKLISTS: readonly { name: string; category: string }[] = [
  { name: "Spamhaus SBL", category: "Major" },
  { name: "Spamhaus XBL", category: "Major" },
  { name: "Spamhaus PBL", category: "Major" },
  { name: "Spamhaus DBL", category: "Major" },
  { name: "Barracuda BRBL", category: "Major" },
  { name: "SpamCop", category: "Major" },
  { name: "SORBS DNSBL", category: "Major" },
  { name: "SORBS DUHL", category: "Secondary" },
  { name: "CBL (Composite)", category: "Major" },
  { name: "UCEPROTECT Level 1", category: "Secondary" },
  { name: "UCEPROTECT Level 2", category: "Secondary" },
  { name: "UCEPROTECT Level 3", category: "Secondary" },
  { name: "Invaluement ivmSIP", category: "Secondary" },
  { name: "Invaluement ivmSIP/24", category: "Secondary" },
  { name: "Abuseat (CBL)", category: "Major" },
  { name: "JustSpam.org", category: "Minor" },
  { name: "NoSolicitado", category: "Minor" },
  { name: "Truncate DNSBL", category: "Minor" },
  { name: "PSBL (Passive)", category: "Minor" },
  { name: "IMP SPAM", category: "Minor" },
  { name: "Lashback UBL", category: "Secondary" },
  { name: "McAfee Threat Intelligence", category: "Major" },
  { name: "Nordspam BL", category: "Minor" },
  { name: "CALIVENT", category: "Minor" },
  { name: "0spam DNSBL", category: "Secondary" },
];

function simulateBlacklist(query: string): BlacklistResult {
  // Simulated — in production use real DNSBL lookups
  const hash = query.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const entries: BlacklistEntry[] = BLACKLISTS.map((bl) => ({
    ...bl,
    listed: hash % 17 === 0 ? bl.name.includes("UCEPROTECT") || bl.name.includes("JustSpam") : false,
  }));

  return {
    query,
    totalChecked: entries.length,
    listedCount: entries.filter((e) => e.listed).length,
    cleanCount: entries.filter((e) => !e.listed).length,
    entries,
  };
}

export function BlacklistChecker(): React.JSX.Element {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<BlacklistResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = useCallback(() => {
    const cleaned = query.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (cleaned.length === 0) return;
    setLoading(true);
    setTimeout(() => {
      setResult(simulateBlacklist(cleaned));
      setLoading(false);
    }, 2000);
  }, [query]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
        <strong>Note:</strong> This is a demo version with simulated results. Real DNSBL lookups across 100+ blacklists will be available soon.
      </div>

      {/* Input */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <label htmlFor="bl-query" className="mb-2 block text-sm font-medium text-text-primary">
          Enter a domain or IP address
        </label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              id="bl-query"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCheck()}
              placeholder="example.com or 192.168.1.1"
              className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-9 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
          <button
            type="button"
            onClick={handleCheck}
            disabled={loading || query.trim().length === 0}
            className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Check Blacklists"}
          </button>
        </div>
      </div>

      {result && (
        <div className="mt-6 space-y-5">
          {/* Summary */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm">
              <p className="text-3xl font-bold text-text-primary">{result.totalChecked}</p>
              <p className="text-sm text-text-secondary">Blacklists Checked</p>
            </div>
            <div className={`rounded-xl border p-5 text-center shadow-sm ${result.listedCount > 0 ? "border-red-200 bg-red-50" : "border-green-200 bg-green-50"}`}>
              <p className={`text-3xl font-bold ${result.listedCount > 0 ? "text-red-600" : "text-green-600"}`}>
                {result.listedCount}
              </p>
              <p className="text-sm text-text-secondary">Listed On</p>
            </div>
            <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-center shadow-sm">
              <p className="text-3xl font-bold text-green-600">{result.cleanCount}</p>
              <p className="text-sm text-text-secondary">Clean</p>
            </div>
          </div>

          {/* Listed */}
          {result.listedCount > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5">
              <h3 className="mb-3 flex items-center gap-2 font-semibold text-red-700">
                <XCircle size={18} /> Found on {result.listedCount} Blacklist{result.listedCount > 1 ? "s" : ""}
              </h3>
              <div className="space-y-2">
                {result.entries.filter((e) => e.listed).map((entry) => (
                  <div key={entry.name} className="flex items-center justify-between rounded-lg bg-red-100/60 px-4 py-2">
                    <span className="text-sm font-medium text-red-800">{entry.name}</span>
                    <span className="rounded-full bg-red-200 px-2.5 py-0.5 text-xs font-medium text-red-700">{entry.category}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clean List */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-green-700">
              <Shield size={18} /> Clean on {result.cleanCount} Blacklists
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {result.entries.filter((e) => !e.listed).map((entry) => (
                <div key={entry.name} className="flex items-center gap-2 text-sm text-text-secondary">
                  <CheckCircle2 size={14} className="shrink-0 text-green-500" />
                  {entry.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
