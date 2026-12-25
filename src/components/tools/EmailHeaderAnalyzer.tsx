"use client";

import { useState, useCallback } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Clock, Shield, Server } from "lucide-react";

interface HeaderHop {
  readonly from: string;
  readonly to: string;
  readonly delay: string;
  readonly protocol: string;
}

interface AuthResult {
  readonly name: string;
  readonly status: "pass" | "fail" | "none";
  readonly detail: string;
}

interface AnalysisResult {
  readonly hops: readonly HeaderHop[];
  readonly auth: readonly AuthResult[];
  readonly sender: string;
  readonly recipient: string;
  readonly subject: string;
  readonly date: string;
  readonly messageId: string;
  readonly tls: boolean;
  readonly spamScore: string;
  readonly totalDelay: string;
}

/** Seconds between two timestamps, formatted; "n/a" when either is missing. */
function formatDelay(newer: number | null, older: number | null): string {
  if (newer === null || older === null) return "n/a";
  const seconds = Math.max(0, Math.round((newer - older) / 1000));
  return `${seconds}s`;
}

/** Reads the timestamp after the last ";" of a Received header. */
function receivedTime(line: string): number | null {
  const stamp = line.slice(line.lastIndexOf(";") + 1).trim();
  const time = Date.parse(stamp);
  return Number.isNaN(time) ? null : time;
}

export function parseHeaders(raw: string): AnalysisResult {
  // Unfold continuation lines (RFC 5322): a line starting with space or tab continues the previous one.
  const lines = raw.replace(/\r?\n[ \t]+/g, " ").split(/\r?\n/);

  // Extract basic headers
  const getHeader = (name: string): string => {
    const line = lines.find((l) => l.toLowerCase().startsWith(name.toLowerCase() + ":"));
    return line ? line.substring(name.length + 1).trim() : "Not found";
  };

  const sender = getHeader("From");
  const recipient = getHeader("To");
  const subject = getHeader("Subject");
  const date = getHeader("Date");
  const messageId = getHeader("Message-ID") || getHeader("Message-Id");

  // Parse Received headers for hops
  const receivedLines = lines.filter((l) => l.toLowerCase().startsWith("received:"));
  const times = receivedLines.map(receivedTime);
  const hops: HeaderHop[] = receivedLines.slice(0, 6).map((line, i) => {
    const fromMatch = line.match(/from\s+([^\s(]+)/i);
    const byMatch = line.match(/by\s+([^\s(]+)/i);
    const withMatch = line.match(/with\s+(\w+)/i);
    return {
      from: fromMatch?.[1] ?? "Unknown",
      to: byMatch?.[1] ?? "Unknown",
      // Received headers are listed newest first; a hop's delay is the gap to the next older one.
      delay: formatDelay(times[i], times[i + 1] ?? null),
      protocol: withMatch?.[1] ?? "SMTP",
    };
  });

  // Parse authentication results
  const authHeader = lines.find((l) => l.toLowerCase().includes("authentication-results")) ?? "";
  const spfStatus = authHeader.includes("spf=pass") ? "pass" : authHeader.includes("spf=fail") ? "fail" : "none";
  const dkimStatus = authHeader.includes("dkim=pass") ? "pass" : authHeader.includes("dkim=fail") ? "fail" : "none";
  const dmarcStatus = authHeader.includes("dmarc=pass") ? "pass" : authHeader.includes("dmarc=fail") ? "fail" : "none";

  const auth: AuthResult[] = [
    { name: "SPF", status: spfStatus, detail: spfStatus === "pass" ? "Sender IP authorized" : spfStatus === "fail" ? "Sender IP not authorized by SPF record" : "No SPF result found in headers" },
    { name: "DKIM", status: dkimStatus, detail: dkimStatus === "pass" ? "Valid DKIM signature" : dkimStatus === "fail" ? "DKIM signature verification failed" : "No DKIM result found in headers" },
    { name: "DMARC", status: dmarcStatus, detail: dmarcStatus === "pass" ? "DMARC alignment passed" : dmarcStatus === "fail" ? "DMARC alignment failed" : "No DMARC result found in headers" },
  ];

  const tls = raw.toLowerCase().includes("tls") || raw.toLowerCase().includes("esmtps");
  const spamScoreLine = lines.find((l) => l.toLowerCase().includes("x-spam-score") || l.toLowerCase().includes("x-spam-status"));
  const spamScore = spamScoreLine ? spamScoreLine.split(":").slice(1).join(":").trim() : "Not available";

  const validTimes = times.filter((t): t is number => t !== null);
  const totalDelay =
    validTimes.length >= 2 ? formatDelay(Math.max(...validTimes), Math.min(...validTimes)) : "n/a";

  return { hops, auth, sender, recipient, subject, date, messageId, tls, spamScore, totalDelay };
}

const STATUS_ICON = {
  pass: { Icon: CheckCircle2, color: "text-green-600" },
  fail: { Icon: XCircle, color: "text-red-600" },
  none: { Icon: AlertTriangle, color: "text-yellow-600" },
} as const;

export function EmailHeaderAnalyzer(): React.JSX.Element {
  const [rawHeaders, setRawHeaders] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = useCallback(() => {
    if (rawHeaders.trim().length < 20) return;
    setResult(parseHeaders(rawHeaders));
  }, [rawHeaders]);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Input */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <label htmlFor="header-input" className="mb-2 block text-sm font-medium text-text-primary">
          Paste your raw email headers
        </label>
        <textarea
          id="header-input"
          value={rawHeaders}
          onChange={(e) => setRawHeaders(e.target.value)}
          placeholder={"Received: from mail-sor-f41.google.com...\nAuthentication-Results: mx.google.com; spf=pass...\nFrom: sender@example.com\nTo: recipient@example.com\n..."}
          rows={10}
          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 font-mono text-xs text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs text-text-muted">
            In Gmail: Open email → three dots → Show original → Copy all headers
          </p>
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={rawHeaders.trim().length < 20}
            className="rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            Analyze Headers
          </button>
        </div>
      </div>

      {result && (
        <div className="mt-6 space-y-5">
          {/* Summary */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MiniCard label="From" value={result.sender} />
            <MiniCard label="To" value={result.recipient} />
            <MiniCard label="Total Hops" value={`${result.hops.length}`} />
            <MiniCard label="Total Delay" value={result.totalDelay} />
          </div>

          {/* Authentication */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 flex items-center gap-2 font-bold text-text-primary">
              <Shield size={18} className="text-brand" /> Authentication Results
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {result.auth.map((a) => {
                const { Icon, color } = STATUS_ICON[a.status];
                return (
                  <div key={a.name} className="rounded-lg border border-gray-100 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Icon size={16} className={color} />
                      <span className="font-semibold text-text-primary">{a.name}</span>
                    </div>
                    <p className="text-xs text-text-secondary">{a.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* TLS & Spam */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`rounded-xl border p-5 ${result.tls ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
              <div className="flex items-center gap-2">
                {result.tls ? <CheckCircle2 size={16} className="text-green-600" /> : <XCircle size={16} className="text-red-600" />}
                <span className="font-semibold text-text-primary">TLS Encryption</span>
              </div>
              <p className="mt-1 text-sm text-text-secondary">
                {result.tls ? "Email was transmitted using TLS encryption" : "No TLS encryption detected — email sent in plain text"}
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <span className="font-semibold text-text-primary">Spam Score</span>
              <p className="mt-1 text-sm text-text-secondary">{result.spamScore}</p>
            </div>
          </div>

          {/* Routing Hops */}
          {result.hops.length > 0 && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-text-primary">
                <Server size={18} className="text-brand" /> Routing Hops
              </h3>
              <div className="space-y-3">
                {result.hops.map((hop, i) => (
                  <div key={i} className="flex items-center gap-4 rounded-lg border border-gray-50 bg-gray-50/50 p-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1 text-sm">
                      <p className="truncate text-text-primary">
                        <span className="text-text-muted">from</span>{" "}
                        <code className="font-medium">{hop.from}</code>{" "}
                        <span className="text-text-muted">→</span>{" "}
                        <code className="font-medium">{hop.to}</code>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-text-muted">
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {hop.delay}
                      </span>
                      <span className="rounded bg-gray-200 px-2 py-0.5">{hop.protocol}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 font-bold text-text-primary">Message Metadata</h3>
            <div className="space-y-2 text-sm">
              <Row label="Subject" value={result.subject} />
              <Row label="Date" value={result.date} />
              <Row label="Message-ID" value={result.messageId} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MiniCard({ label, value }: { readonly label: string; readonly value: string }): React.JSX.Element {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-text-muted">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold text-text-primary" title={value}>{value}</p>
    </div>
  );
}

function Row({ label, value }: { readonly label: string; readonly value: string }): React.JSX.Element {
  return (
    <div className="flex items-start gap-3 border-b border-gray-50 pb-2 last:border-0">
      <span className="w-24 shrink-0 text-text-muted">{label}</span>
      <span className="font-mono text-xs text-text-primary break-all">{value}</span>
    </div>
  );
}
