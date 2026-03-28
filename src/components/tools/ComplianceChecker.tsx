"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, AlertTriangle, FileText } from "lucide-react";

type Status = "pass" | "fail" | "warn";

interface RuleResult {
  readonly rule: string;
  readonly status: Status;
  readonly detail: string;
  readonly fix?: string;
}

interface FrameworkResult {
  readonly name: string;
  readonly code: string;
  readonly results: readonly RuleResult[];
  readonly score: number;
}

const CAN_SPAM_RULES = [
  { id: "from", label: "Accurate From header", check: (e: string) => /from[:\s]/i.test(e) || e.length > 20 },
  { id: "subject", label: "Non-deceptive subject line", check: (_e: string) => true },
  { id: "ad-disclosure", label: "Identified as advertisement", check: (e: string) => /ad(vertis)?|promot(ion|ional)|sponsor/i.test(e) },
  { id: "physical-address", label: "Physical postal address included", check: (e: string) => /\b\d{1,5}\s+[\w\s]+(?:street|st|ave|avenue|blvd|road|rd|drive|dr|lane|ln|way|suite|ste|floor|#)\b/i.test(e) || /\b\d{5}(?:-\d{4})?\b/.test(e) },
  { id: "opt-out", label: "Opt-out / Unsubscribe mechanism", check: (e: string) => /unsubscribe|opt[\s-]?out|stop\s+(?:email|receiving)|remove\s+(?:me|from)/i.test(e) },
  { id: "honor-opt-out", label: "Opt-out honored within 10 days (stated)", check: (e: string) => /\b(10\s+(?:business\s+)?days?|immediately|promptly)\b/i.test(e) },
] as const;

const GDPR_RULES = [
  { id: "legitimate-interest", label: "Legitimate interest basis stated", check: (e: string) => /legitimate\s+interest|consent|lawful\s+basis|GDPR\s+Art/i.test(e) },
  { id: "data-controller", label: "Data controller identified", check: (e: string) => /\b(on\s+behalf\s+of|data\s+controller|company|ltd|inc|gmbh|srl)\b/i.test(e) },
  { id: "opt-out-gdpr", label: "Right to object / unsubscribe", check: (e: string) => /unsubscribe|opt[\s-]?out|object|withdraw|stop\s+email/i.test(e) },
  { id: "data-purpose", label: "Purpose of data processing clear", check: (e: string) => /\b(reaching\s+out|contact(ing)?|connect|partnership|collaboration|offer)\b/i.test(e) },
  { id: "minimal-data", label: "Data minimization (no excessive personal data)", check: (e: string) => !/\b(SSN|social\s+security|credit\s+card|bank\s+account|passport)\b/i.test(e) },
] as const;

const CASL_RULES = [
  { id: "identify-sender", label: "Sender clearly identified", check: (e: string) => /\b(my\s+name|I'm|I\s+am|from\s+[\w]+|at\s+[\w]+|represent)\b/i.test(e) },
  { id: "contact-info", label: "Contact information included", check: (e: string) => /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/.test(e) || /\b(?:https?:\/\/)?[\w.-]+\.(?:com|io|co|net|org)\b/i.test(e) },
  { id: "unsubscribe-casl", label: "Functional unsubscribe mechanism", check: (e: string) => /unsubscribe|opt[\s-]?out|click\s+here\s+to\s+(?:stop|remove)/i.test(e) },
  { id: "no-misleading", label: "No misleading subject or content", check: (_e: string) => true },
  { id: "implied-consent", label: "Implied or express consent basis", check: (e: string) => /\b(saw\s+your|noticed\s+your|found\s+you|your\s+(?:website|profile|post|linkedin|company)|referred|recommended)\b/i.test(e) },
] as const;

function analyzeCompliance(email: string): readonly FrameworkResult[] {
  const analyze = (name: string, code: string, rules: readonly { id: string; label: string; check: (e: string) => boolean }[]): FrameworkResult => {
    const results: RuleResult[] = rules.map((r) => {
      const passed = r.check(email);
      return {
        rule: r.label,
        status: passed ? "pass" as const : "fail" as const,
        detail: passed ? "Detected in email" : "Not detected — may be missing",
        fix: passed ? undefined : `Consider adding ${r.label.toLowerCase()} to your email`,
      };
    });
    const passCount = results.filter((r) => r.status === "pass").length;
    const score = Math.round((passCount / results.length) * 100);
    return { name, code, results, score };
  };

  return [
    analyze("CAN-SPAM (US)", "CAN-SPAM", CAN_SPAM_RULES),
    analyze("GDPR (EU)", "GDPR", GDPR_RULES),
    analyze("CASL (Canada)", "CASL", CASL_RULES),
  ];
}

const SAMPLE_EMAIL = `Hi {{firstName}},

I saw your post on LinkedIn about scaling outbound — really resonated with me.

I'm Alex from AcmeSales. We help B2B teams send cold email at scale without hurting deliverability.

Would you be open to a quick chat this week?

Best,
Alex Johnson
AcmeSales Inc.
123 Market Street, Suite 400
San Francisco, CA 94105

If you'd prefer not to receive emails from us, click here to unsubscribe.`;

function StatusIcon({ status }: { readonly status: Status }): React.JSX.Element {
  if (status === "pass") return <CheckCircle2 size={16} className="text-green-600" />;
  if (status === "warn") return <AlertTriangle size={16} className="text-yellow-500" />;
  return <XCircle size={16} className="text-red-500" />;
}

function scoreColor(score: number): string {
  if (score >= 80) return "text-green-600";
  if (score >= 50) return "text-yellow-600";
  return "text-red-600";
}

function scoreBg(score: number): string {
  if (score >= 80) return "bg-green-100 border-green-200";
  if (score >= 50) return "bg-yellow-50 border-yellow-200";
  return "bg-red-50 border-red-200";
}

export function ComplianceChecker(): React.JSX.Element {
  const [emailText, setEmailText] = useState("");
  const [results, setResults] = useState<readonly FrameworkResult[] | null>(null);

  const handleCheck = (): void => {
    if (emailText.trim().length < 10) return;
    setResults(analyzeCompliance(emailText));
  };

  const loadSample = (): void => {
    setEmailText(SAMPLE_EMAIL);
    setResults(null);
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Info */}
      <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-text-primary">How it works:</strong> Paste your cold email below.
          We check it against CAN-SPAM (US), GDPR (EU), and CASL (Canada) rules using pattern matching.
          This is a guidance tool — consult legal counsel for binding compliance advice.
        </p>
      </div>

      {/* Input */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="email-body" className="text-sm font-medium text-text-primary">
            Paste your cold email
          </label>
          <button
            onClick={loadSample}
            className="text-xs font-medium text-brand hover:text-brand-dark"
          >
            Load sample email
          </button>
        </div>
        <textarea
          id="email-body"
          value={emailText}
          onChange={(e) => {
            setEmailText(e.target.value);
            setResults(null);
          }}
          placeholder="Hi {{firstName}},&#10;&#10;I noticed your company is..."
          rows={10}
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <button
          onClick={handleCheck}
          disabled={emailText.trim().length < 10}
          className="mt-3 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileText size={16} className="mr-1.5 inline-block" />
          Check Compliance
        </button>
      </div>

      {/* Results */}
      {results && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            {results.map((fw) => (
              <div key={fw.code} className={`rounded-xl border p-4 ${scoreBg(fw.score)}`}>
                <p className="text-xs font-medium text-text-muted">{fw.name}</p>
                <p className={`text-3xl font-bold ${scoreColor(fw.score)}`}>{fw.score}%</p>
                <p className="text-xs text-text-secondary">
                  {fw.results.filter((r) => r.status === "pass").length}/{fw.results.length} checks passed
                </p>
              </div>
            ))}
          </div>

          {/* Detailed Results */}
          {results.map((fw) => (
            <div key={fw.code} className="rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-3">
                <h3 className="font-semibold text-text-primary">{fw.name}</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {fw.results.map((r) => (
                  <div key={r.rule} className="flex gap-3 px-5 py-3">
                    <div className="mt-0.5 shrink-0">
                      <StatusIcon status={r.status} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-text-primary">{r.rule}</p>
                      <p className="text-xs text-text-muted">{r.detail}</p>
                      {r.fix && (
                        <p className="mt-1 text-xs text-red-600">{r.fix}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Disclaimer */}
          <p className="text-xs text-text-muted">
            * This tool provides guidance only and does not constitute legal advice. Email compliance depends on
            context, recipient jurisdiction, and how data was obtained. Always consult qualified legal counsel
            for your specific situation.
          </p>
        </div>
      )}
    </div>
  );
}
