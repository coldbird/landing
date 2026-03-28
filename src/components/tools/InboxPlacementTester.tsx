"use client";

import { useState, useCallback } from "react";
import { Inbox, Send, Loader2, CheckCircle2, AlertTriangle, XCircle, RefreshCw, Copy, Check } from "lucide-react";

const API_BASE = "https://sxydkib3oc.execute-api.ap-south-1.amazonaws.com";

interface SeedMailbox {
  readonly provider: string;
  readonly email: string;
}

interface PlacementResult {
  readonly email: string;
  readonly provider: string;
  readonly folder: string;
  readonly status: "inbox" | "spam" | "promotions" | "not_found" | "error";
}

interface SpamTestResponse {
  readonly sender: string;
  readonly results: readonly PlacementResult[];
  readonly checkedAt: string;
}

type Step = "seeds" | "waiting" | "results";

function folderConfig(status: string): { icon: React.ReactNode; color: string; bg: string; label: string } {
  switch (status) {
    case "inbox":
      return { icon: <CheckCircle2 size={16} />, color: "text-green-600", bg: "bg-green-50", label: "Inbox" };
    case "promotions":
      return { icon: <AlertTriangle size={16} />, color: "text-yellow-600", bg: "bg-yellow-50", label: "Promotions" };
    case "spam":
      return { icon: <XCircle size={16} />, color: "text-red-600", bg: "bg-red-50", label: "Spam" };
    case "not_found":
      return { icon: <AlertTriangle size={16} />, color: "text-gray-500", bg: "bg-gray-50", label: "Not Delivered" };
    default:
      return { icon: <XCircle size={16} />, color: "text-gray-400", bg: "bg-gray-50", label: "Error" };
  }
}

export function InboxPlacementTester(): React.JSX.Element {
  const [step, setStep] = useState<Step>("seeds");
  const [seeds, setSeeds] = useState<readonly SeedMailbox[]>([]);
  const [senderEmail, setSenderEmail] = useState("");
  const [results, setResults] = useState<SpamTestResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchSeeds = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/seed-mailboxes`);
      if (!res.ok) throw new Error(`Failed to fetch seed mailboxes (${res.status})`);
      const data: SeedMailbox[] = await res.json();
      setSeeds(data);
      setStep("seeds");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load seed mailboxes");
    } finally {
      setLoading(false);
    }
  }, []);

  const runTest = useCallback(async () => {
    if (!senderEmail.trim()) return;
    setLoading(true);
    setError(null);
    setStep("waiting");
    try {
      const res = await fetch(
        `${API_BASE}/api/spam_test?mailbox=${encodeURIComponent(senderEmail.trim())}`,
      );
      if (!res.ok) throw new Error(`Spam test failed (${res.status})`);
      const data: SpamTestResponse = await res.json();
      setResults(data);
      setStep("results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to run placement test");
      setStep("seeds");
    } finally {
      setLoading(false);
    }
  }, [senderEmail]);

  const copySeeds = async (): Promise<void> => {
    const text = seeds.map((s) => s.email).join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Group results by provider
  const grouped = results?.results.reduce<Record<string, PlacementResult[]>>((acc, r) => {
    const key = r.provider || "Other";
    if (!acc[key]) acc[key] = [];
    acc[key].push(r);
    return acc;
  }, {});

  const inboxCount = results?.results.filter((r) => r.status === "inbox").length ?? 0;
  const spamCount = results?.results.filter((r) => r.status === "spam").length ?? 0;
  const promoCount = results?.results.filter((r) => r.status === "promotions").length ?? 0;
  const notFoundCount = results?.results.filter((r) => r.status === "not_found" || r.status === "error").length ?? 0;
  const total = results?.results.length ?? 0;
  const inboxRate = total > 0 ? Math.round((inboxCount / total) * 100) : 0;

  return (
    <div className="mx-auto max-w-4xl">
      {/* Info */}
      <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
        <h3 className="mb-1 text-sm font-semibold text-text-primary">How it works</h3>
        <ol className="list-inside list-decimal space-y-1 text-sm text-text-secondary">
          <li>Click &quot;Load Seed Addresses&quot; to get our test mailboxes across Gmail, Outlook, Yahoo, and iCloud</li>
          <li>Send your test email to ALL seed addresses from your mailbox</li>
          <li>Enter your sender email and click &quot;Check Placement&quot; — we&apos;ll check where it landed</li>
        </ol>
      </div>

      {/* Step 1: Load seeds */}
      {step === "seeds" && seeds.length === 0 && (
        <div className="text-center">
          <button
            onClick={fetchSeeds}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-50"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Inbox size={16} />}
            {loading ? "Loading..." : "Load Seed Addresses"}
          </button>
        </div>
      )}

      {/* Seed Addresses Display */}
      {seeds.length > 0 && step === "seeds" && (
        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-text-primary">
                Send your test email to these {seeds.length} addresses:
              </h3>
              <button
                onClick={copySeeds}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-text-secondary hover:bg-gray-50"
              >
                {copied ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
                {copied ? "Copied!" : "Copy All"}
              </button>
            </div>
            <div className="max-h-60 overflow-y-auto rounded-lg border border-gray-100 bg-gray-50 p-3">
              {seeds.map((s) => (
                <div key={s.email} className="flex items-center justify-between py-1.5 text-sm">
                  <code className="font-mono text-text-primary">{s.email}</code>
                  <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-text-muted">{s.provider}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enter sender email */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="mb-3 text-sm text-text-secondary">
              After sending, enter your sender email address below:
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && runTest()}
                placeholder="you@yourdomain.com"
                className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
              <button
                onClick={runTest}
                disabled={loading || !senderEmail.trim()}
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-50"
              >
                <Send size={16} />
                Check Placement
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Waiting */}
      {step === "waiting" && (
        <div className="py-16 text-center">
          <Loader2 size={48} className="mx-auto mb-4 animate-spin text-brand" />
          <p className="text-lg font-semibold text-text-primary">Checking inbox placement...</p>
          <p className="text-sm text-text-muted">
            We&apos;re checking each seed mailbox. This may take up to 30 seconds.
          </p>
        </div>
      )}

      {/* Results */}
      {step === "results" && results && (
        <div className="space-y-6">
          {/* Score */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
            <p className="mb-1 text-sm text-text-muted">Inbox Placement Rate</p>
            <div className={`mx-auto inline-flex h-24 w-24 items-center justify-center rounded-full ${inboxRate >= 80 ? "bg-green-100" : inboxRate >= 50 ? "bg-yellow-100" : "bg-red-100"}`}>
              <span className={`text-4xl font-bold ${inboxRate >= 80 ? "text-green-600" : inboxRate >= 50 ? "text-yellow-600" : "text-red-600"}`}>
                {inboxRate}%
              </span>
            </div>
            <p className="mt-2 text-sm text-text-secondary">
              Tested from <strong>{results.sender}</strong> at {new Date(results.checkedAt).toLocaleString()}
            </p>
          </div>

          {/* Summary */}
          <div className="grid gap-3 sm:grid-cols-4">
            <SummaryCard label="Inbox" count={inboxCount} total={total} color="text-green-600" bg="bg-green-50" />
            <SummaryCard label="Promotions" count={promoCount} total={total} color="text-yellow-600" bg="bg-yellow-50" />
            <SummaryCard label="Spam" count={spamCount} total={total} color="text-red-600" bg="bg-red-50" />
            <SummaryCard label="Not Found" count={notFoundCount} total={total} color="text-gray-500" bg="bg-gray-50" />
          </div>

          {/* Per Provider */}
          {grouped && Object.entries(grouped).map(([provider, items]) => (
            <div key={provider} className="rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-3">
                <h3 className="font-semibold text-text-primary">{provider}</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {items.map((r) => {
                  const cfg = folderConfig(r.status);
                  return (
                    <div key={r.email} className={`flex items-center justify-between px-5 py-3 ${cfg.bg}`}>
                      <code className="text-sm text-text-primary">{r.email}</code>
                      <span className={`inline-flex items-center gap-1 text-sm font-medium ${cfg.color}`}>
                        {cfg.icon} {cfg.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Retest */}
          <div className="text-center">
            <button
              onClick={() => { setStep("seeds"); setResults(null); }}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-text-secondary hover:bg-gray-50"
            >
              <RefreshCw size={14} />
              Run Another Test
            </button>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  label,
  count,
  total,
  color,
  bg,
}: {
  readonly label: string;
  readonly count: number;
  readonly total: number;
  readonly color: string;
  readonly bg: string;
}): React.JSX.Element {
  return (
    <div className={`rounded-xl p-4 text-center ${bg}`}>
      <p className={`text-2xl font-bold ${color}`}>{count}</p>
      <p className="text-xs text-text-muted">
        {label} ({total > 0 ? Math.round((count / total) * 100) : 0}%)
      </p>
    </div>
  );
}
