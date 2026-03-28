"use client";

import { useState, useTransition } from "react";
import { parseDmarcReport, type DmarcReportResult } from "@/app/actions/tools";
import { FileBarChart, Upload, Loader2, CheckCircle2, XCircle, AlertTriangle, Shield } from "lucide-react";

const SAMPLE_XML = `<?xml version="1.0" encoding="UTF-8"?>
<feedback>
  <report_metadata>
    <org_name>google.com</org_name>
    <report_id>12345678901234567</report_id>
    <date_range><begin>1711929600</begin><end>1712016000</end></date_range>
  </report_metadata>
  <policy_published>
    <domain>example-outbound.com</domain>
    <adkim>r</adkim>
    <aspf>r</aspf>
    <p>quarantine</p>
    <sp>quarantine</sp>
    <pct>100</pct>
  </policy_published>
  <record>
    <row>
      <source_ip>209.85.220.41</source_ip>
      <count>1523</count>
      <policy_evaluated><disposition>none</disposition><dkim>pass</dkim><spf>pass</spf></policy_evaluated>
    </row>
    <identifiers><header_from>example-outbound.com</header_from></identifiers>
    <auth_results>
      <dkim><domain>example-outbound.com</domain><result>pass</result></dkim>
      <spf><domain>example-outbound.com</domain><result>pass</result></spf>
    </auth_results>
  </record>
  <record>
    <row>
      <source_ip>198.51.100.22</source_ip>
      <count>47</count>
      <policy_evaluated><disposition>quarantine</disposition><dkim>fail</dkim><spf>fail</spf></policy_evaluated>
    </row>
    <identifiers><header_from>example-outbound.com</header_from></identifiers>
    <auth_results>
      <dkim><domain>unknown-sender.net</domain><result>fail</result></dkim>
      <spf><domain>unknown-sender.net</domain><result>fail</result></spf>
    </auth_results>
  </record>
  <record>
    <row>
      <source_ip>203.0.113.5</source_ip>
      <count>12</count>
      <policy_evaluated><disposition>none</disposition><dkim>pass</dkim><spf>fail</spf></policy_evaluated>
    </row>
    <identifiers><header_from>example-outbound.com</header_from></identifiers>
    <auth_results>
      <dkim><domain>example-outbound.com</domain><result>pass</result></dkim>
      <spf><domain>mx-relay.example.com</domain><result>fail</result></spf>
    </auth_results>
  </record>
</feedback>`;

function passRate(pass: number, total: number): string {
  if (total === 0) return "0%";
  return `${Math.round((pass / total) * 100)}%`;
}

export function DmarcReportAnalyzer(): React.JSX.Element {
  const [xmlInput, setXmlInput] = useState("");
  const [result, setResult] = useState<DmarcReportResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAnalyze = (): void => {
    if (xmlInput.trim().length < 50) return;
    setError(null);
    startTransition(async () => {
      try {
        const res = await parseDmarcReport(xmlInput);
        if (!res.domain && !res.orgName) {
          setError("Could not parse the XML. Make sure it is a valid DMARC aggregate report.");
          return;
        }
        setResult(res);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to parse report");
      }
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result;
      if (typeof text === "string") {
        setXmlInput(text);
        setResult(null);
      }
    };
    reader.readAsText(file);
  };

  const loadSample = (): void => {
    setXmlInput(SAMPLE_XML);
    setResult(null);
  };

  return (
    <div className="mx-auto max-w-5xl">
      {/* Info */}
      <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-text-primary">How it works:</strong> Upload or paste a DMARC aggregate XML
          report (typically emailed by Gmail, Outlook, Yahoo). The report is parsed server-side — your data
          never leaves our server action.
        </p>
      </div>

      {/* Input */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-semibold text-text-primary">DMARC Aggregate Report (XML)</h3>
          <div className="flex gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-text-secondary hover:bg-gray-50">
              <Upload size={12} /> Upload .xml
              <input
                type="file"
                accept=".xml,text/xml,application/xml"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            <button onClick={loadSample} className="text-xs font-medium text-brand hover:text-brand-dark">
              Load sample
            </button>
          </div>
        </div>

        <textarea
          value={xmlInput}
          onChange={(e) => { setXmlInput(e.target.value); setResult(null); }}
          placeholder="Paste your DMARC XML report here..."
          rows={8}
          className="mb-4 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-xs text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />

        <button
          onClick={handleAnalyze}
          disabled={isPending || xmlInput.trim().length < 50}
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? <Loader2 size={16} className="animate-spin" /> : <FileBarChart size={16} />}
          {isPending ? "Parsing..." : "Analyze Report"}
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
          {/* Report Metadata */}
          <div className="grid gap-4 sm:grid-cols-4">
            <MetaCard label="Reporting Org" value={result.orgName || "—"} />
            <MetaCard label="Domain" value={result.domain || "—"} />
            <MetaCard label="Policy" value={`p=${result.policy}`} />
            <MetaCard label="Date Range" value={result.dateRange} />
          </div>

          {/* Summary */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm">
              <p className="text-3xl font-bold text-text-primary">{result.totalEmails.toLocaleString()}</p>
              <p className="text-sm text-text-muted">Total Emails</p>
            </div>
            <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-center">
              <p className="text-3xl font-bold text-green-600">{passRate(result.passCount, result.totalEmails)}</p>
              <p className="text-sm text-green-700">Fully Aligned ({result.passCount.toLocaleString()})</p>
            </div>
            <div className={`rounded-xl border p-5 text-center ${result.failCount > 0 ? "border-red-200 bg-red-50" : "border-green-200 bg-green-50"}`}>
              <p className={`text-3xl font-bold ${result.failCount > 0 ? "text-red-600" : "text-green-600"}`}>
                {result.failCount.toLocaleString()}
              </p>
              <p className={`text-sm ${result.failCount > 0 ? "text-red-700" : "text-green-700"}`}>
                Failed / Misaligned
              </p>
            </div>
          </div>

          {/* Source Breakdown Table */}
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="px-4 py-3 text-left font-semibold text-text-primary">Source IP</th>
                  <th className="px-4 py-3 text-right font-semibold text-text-primary">Count</th>
                  <th className="px-4 py-3 text-center font-semibold text-text-primary">SPF</th>
                  <th className="px-4 py-3 text-left font-semibold text-text-primary">SPF Domain</th>
                  <th className="px-4 py-3 text-center font-semibold text-text-primary">DKIM</th>
                  <th className="px-4 py-3 text-left font-semibold text-text-primary">DKIM Domain</th>
                  <th className="px-4 py-3 text-center font-semibold text-text-primary">Disposition</th>
                </tr>
              </thead>
              <tbody>
                {result.sources.map((src, i) => {
                  const isUnauthorized = src.spfResult === "fail" && src.dkimResult === "fail";
                  return (
                    <tr key={i} className={`border-b border-gray-50 ${isUnauthorized ? "bg-red-50/50" : ""}`}>
                      <td className="px-4 py-2.5 font-mono text-xs text-text-primary">
                        {src.sourceIp}
                        {isUnauthorized && (
                          <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                            UNAUTHORIZED
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 text-right font-medium text-text-primary">{src.count.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-center">
                        <AuthBadge result={src.spfResult} />
                      </td>
                      <td className="px-4 py-2.5 text-xs text-text-muted">{src.spfDomain || "—"}</td>
                      <td className="px-4 py-2.5 text-center">
                        <AuthBadge result={src.dkimResult} />
                      </td>
                      <td className="px-4 py-2.5 text-xs text-text-muted">{src.dkimDomain || "—"}</td>
                      <td className="px-4 py-2.5 text-center">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          src.disposition === "none" ? "bg-green-100 text-green-700" :
                          src.disposition === "quarantine" ? "bg-yellow-100 text-yellow-700" :
                          "bg-red-100 text-red-700"
                        }`}>
                          {src.disposition || "none"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Alerts */}
          {result.failCount > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="mb-2 flex items-center gap-2 font-semibold text-amber-800">
                <AlertTriangle size={16} /> Action Required
              </h3>
              <ul className="space-y-1 text-sm text-amber-700">
                <li>
                  • <strong>{result.failCount}</strong> email(s) failed alignment — these may be
                  unauthorized senders spoofing your domain or misconfigured forwarding.
                </li>
                <li>
                  • Check the &quot;UNAUTHORIZED&quot; sources above. If you don&apos;t recognize the
                  IP, someone may be spoofing your domain.
                </li>
                {result.policy === "none" && (
                  <li>
                    • Your DMARC policy is <code className="rounded bg-amber-100 px-1">p=none</code> — failing
                    emails are still delivered. Upgrade to <code className="rounded bg-amber-100 px-1">p=quarantine</code>{" "}
                    or <code className="rounded bg-amber-100 px-1">p=reject</code>.
                  </li>
                )}
              </ul>
            </div>
          )}

          <div className="flex items-center justify-center gap-2 text-xs text-text-muted">
            <Shield size={12} />
            <span>Report parsed server-side. Your XML data is not stored.</span>
          </div>
        </div>
      )}
    </div>
  );
}

function MetaCard({ label, value }: { readonly label: string; readonly value: string }): React.JSX.Element {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <p className="text-xs text-text-muted">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-text-primary">{value}</p>
    </div>
  );
}

function AuthBadge({ result }: { readonly result: string }): React.JSX.Element {
  if (result === "pass") {
    return <span className="inline-flex items-center gap-0.5 text-xs font-medium text-green-600"><CheckCircle2 size={12} /> pass</span>;
  }
  if (result === "fail") {
    return <span className="inline-flex items-center gap-0.5 text-xs font-medium text-red-600"><XCircle size={12} /> fail</span>;
  }
  return <span className="text-xs text-text-muted">{result || "—"}</span>;
}
