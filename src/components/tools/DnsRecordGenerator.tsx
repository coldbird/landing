"use client";

import { useState, useCallback } from "react";
import { Copy, Check, ChevronDown, ChevronUp, Globe } from "lucide-react";

type EmailProvider = "google-workspace" | "microsoft-365" | "azure";
type DnsHost = "cloudflare" | "godaddy" | "namecheap" | "route53";
type DmarcPolicy = "none" | "quarantine" | "reject";

interface GeneratedRecords {
  readonly spf: { readonly type: string; readonly host: string; readonly value: string };
  readonly dkim: { readonly type: string; readonly host: string; readonly value: string; readonly note: string };
  readonly dmarc: { readonly type: string; readonly host: string; readonly value: string };
  readonly mx: readonly { readonly type: string; readonly host: string; readonly value: string; readonly priority: string }[];
}

const PROVIDER_LABELS: Record<EmailProvider, string> = {
  "google-workspace": "Google Workspace",
  "microsoft-365": "Microsoft 365",
  azure: "Azure (Outlook)",
};

const HOST_LABELS: Record<DnsHost, string> = {
  cloudflare: "Cloudflare",
  godaddy: "GoDaddy",
  namecheap: "Namecheap",
  route53: "AWS Route 53",
};

const SETUP_INSTRUCTIONS: Record<DnsHost, readonly string[]> = {
  cloudflare: [
    "Log in to Cloudflare → select your domain",
    "Go to DNS → Records",
    "Click \"Add Record\" for each record below",
    "Set the proxy status to \"DNS only\" (gray cloud) for MX and TXT records",
    "Save each record. DNS propagation takes 1–5 minutes on Cloudflare.",
  ],
  godaddy: [
    "Log in to GoDaddy → My Products → find your domain",
    "Click DNS → Manage Zones",
    "Click \"Add\" to create each record below",
    "For TXT records, paste the full value in the \"Value\" field",
    "Save. Propagation can take up to 48 hours (usually 1–4 hours).",
  ],
  namecheap: [
    "Log in to Namecheap → Domain List → Manage",
    "Go to Advanced DNS tab",
    "Click \"Add New Record\" for each record",
    "For TXT records, use @ as the Host for the domain root",
    "Save all changes. Propagation takes 30 minutes to 48 hours.",
  ],
  route53: [
    "Open AWS Console → Route 53 → Hosted Zones → select your domain",
    "Click \"Create Record\" for each DNS record below",
    "Choose \"Simple routing\" for each record",
    "For TXT records, wrap the value in double quotes",
    "Changes propagate within 60 seconds on Route 53.",
  ],
};

function generateRecords(
  domain: string,
  provider: EmailProvider,
  dmarcPolicy: DmarcPolicy,
): GeneratedRecords {
  const spfMap: Record<EmailProvider, string> = {
    "google-workspace": `v=spf1 include:_spf.google.com ~all`,
    "microsoft-365": `v=spf1 include:spf.protection.outlook.com ~all`,
    azure: `v=spf1 include:spf.protection.outlook.com ~all`,
  };

  const dkimMap: Record<EmailProvider, { host: string; value: string; note: string }> = {
    "google-workspace": {
      host: `google._domainkey.${domain}`,
      value: "Generated in Google Admin Console → Apps → Gmail → Authenticate Email → Generate New Record",
      note: "Google generates a unique DKIM key for each domain. You must generate it in the Admin Console first, then paste the TXT record value here.",
    },
    "microsoft-365": {
      host: `selector1._domainkey.${domain}`,
      value: `selector1-${domain.replace(/\./g, "-")}._domainkey.${domain.split(".")[0]}.onmicrosoft.com`,
      note: "Microsoft 365 uses CNAME records for DKIM. Create two CNAME records: selector1._domainkey and selector2._domainkey pointing to your onmicrosoft.com domain.",
    },
    azure: {
      host: `selector1._domainkey.${domain}`,
      value: `selector1-${domain.replace(/\./g, "-")}._domainkey.${domain.split(".")[0]}.onmicrosoft.com`,
      note: "Same as Microsoft 365. Configure DKIM in the Microsoft Defender portal → Email Authentication → DKIM.",
    },
  };

  const mxMap: Record<EmailProvider, readonly { type: string; host: string; value: string; priority: string }[]> = {
    "google-workspace": [
      { type: "MX", host: domain, value: "aspmx.l.google.com", priority: "1" },
      { type: "MX", host: domain, value: "alt1.aspmx.l.google.com", priority: "5" },
      { type: "MX", host: domain, value: "alt2.aspmx.l.google.com", priority: "5" },
      { type: "MX", host: domain, value: "alt3.aspmx.l.google.com", priority: "10" },
      { type: "MX", host: domain, value: "alt4.aspmx.l.google.com", priority: "10" },
    ],
    "microsoft-365": [
      { type: "MX", host: domain, value: `${domain.split(".")[0]}-com.mail.protection.outlook.com`, priority: "0" },
    ],
    azure: [
      { type: "MX", host: domain, value: `${domain.split(".")[0]}-com.mail.protection.outlook.com`, priority: "0" },
    ],
  };

  const rua = `rua=mailto:dmarc@${domain}`;
  const dmarcValue = `v=DMARC1; p=${dmarcPolicy}; ${rua}; pct=100; adkim=s; aspf=s`;

  return {
    spf: { type: "TXT", host: domain, value: spfMap[provider] },
    dkim: { type: "TXT", host: dkimMap[provider].host, value: dkimMap[provider].value, note: dkimMap[provider].note },
    dmarc: { type: "TXT", host: `_dmarc.${domain}`, value: dmarcValue },
    mx: mxMap[provider],
  };
}

function CopyButton({ text }: { readonly text: string }): React.JSX.Element {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1 rounded-md bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand hover:bg-brand/20 transition-colors"
      title="Copy to clipboard"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function RecordCard({
  label,
  type,
  host,
  value,
  note,
  priority,
}: {
  readonly label: string;
  readonly type: string;
  readonly host: string;
  readonly value: string;
  readonly note?: string;
  readonly priority?: string;
}): React.JSX.Element {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="font-semibold text-text-primary">{label}</h4>
        <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-medium text-brand">
          {type}
        </span>
      </div>
      <div className="space-y-2 text-sm">
        <div>
          <span className="text-text-muted">Host / Name:</span>
          <div className="mt-1 flex items-center justify-between rounded-md bg-gray-50 px-3 py-2">
            <code className="text-xs text-text-primary break-all">{host}</code>
            <CopyButton text={host} />
          </div>
        </div>
        <div>
          <span className="text-text-muted">Value:</span>
          <div className="mt-1 flex items-center justify-between rounded-md bg-gray-50 px-3 py-2">
            <code className="text-xs text-text-primary break-all">{value}</code>
            <CopyButton text={value} />
          </div>
        </div>
        {priority && (
          <div>
            <span className="text-text-muted">Priority:</span>
            <div className="mt-1 rounded-md bg-gray-50 px-3 py-2">
              <code className="text-xs text-text-primary">{priority}</code>
            </div>
          </div>
        )}
      </div>
      {note && (
        <p className="mt-3 rounded-lg bg-yellow-50 p-3 text-xs text-yellow-800">
          ⚠️ {note}
        </p>
      )}
    </div>
  );
}

export function DnsRecordGenerator(): React.JSX.Element {
  const [domain, setDomain] = useState("");
  const [provider, setProvider] = useState<EmailProvider>("google-workspace");
  const [dnsHost, setDnsHost] = useState<DnsHost>("cloudflare");
  const [dmarcPolicy, setDmarcPolicy] = useState<DmarcPolicy>("none");
  const [records, setRecords] = useState<GeneratedRecords | null>(null);
  const [showInstructions, setShowInstructions] = useState(false);

  const handleGenerate = useCallback(() => {
    const cleaned = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (cleaned.length === 0 || !cleaned.includes(".")) return;
    setRecords(generateRecords(cleaned, provider, dmarcPolicy));
  }, [domain, provider, dmarcPolicy]);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Input Form */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="domain-input" className="mb-1.5 block text-sm font-medium text-text-primary">
              Your Domain
            </label>
            <div className="relative">
              <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                id="domain-input"
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                placeholder="example.com"
                className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-9 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="provider-select" className="mb-1.5 block text-sm font-medium text-text-primary">
              Email Provider
            </label>
            <select
              id="provider-select"
              value={provider}
              onChange={(e) => setProvider(e.target.value as EmailProvider)}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              {Object.entries(PROVIDER_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="host-select" className="mb-1.5 block text-sm font-medium text-text-primary">
              DNS Host
            </label>
            <select
              id="host-select"
              value={dnsHost}
              onChange={(e) => setDnsHost(e.target.value as DnsHost)}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              {Object.entries(HOST_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dmarc-select" className="mb-1.5 block text-sm font-medium text-text-primary">
              DMARC Policy
            </label>
            <select
              id="dmarc-select"
              value={dmarcPolicy}
              onChange={(e) => setDmarcPolicy(e.target.value as DmarcPolicy)}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              <option value="none">None (monitoring only — recommended to start)</option>
              <option value="quarantine">Quarantine (send failures to spam)</option>
              <option value="reject">Reject (block failures entirely)</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleGenerate}
              className="w-full rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Generate DNS Records
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {records && (
        <div className="mt-8 space-y-5">
          {/* Setup Instructions */}
          <button
            type="button"
            onClick={() => setShowInstructions(!showInstructions)}
            className="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-colors hover:bg-gray-50"
          >
            <span className="font-semibold text-text-primary">
              Step-by-Step Setup Instructions for {HOST_LABELS[dnsHost]}
            </span>
            {showInstructions ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {showInstructions && (
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
              <ol className="space-y-2">
                {SETUP_INSTRUCTIONS[dnsHost].map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-blue-900">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-200 text-xs font-bold text-blue-800">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* SPF Record */}
          <RecordCard
            label="SPF Record"
            type={records.spf.type}
            host="@"
            value={records.spf.value}
          />

          {/* DKIM Record */}
          <RecordCard
            label="DKIM Record"
            type={records.dkim.type}
            host={records.dkim.host}
            value={records.dkim.value}
            note={records.dkim.note}
          />

          {/* DMARC Record */}
          <RecordCard
            label="DMARC Record"
            type={records.dmarc.type}
            host="_dmarc"
            value={records.dmarc.value}
          />

          {/* MX Records */}
          <h3 className="mt-6 text-lg font-bold text-text-primary">MX Records</h3>
          <div className="space-y-3">
            {records.mx.map((mx, i) => (
              <RecordCard
                key={i}
                label={`MX Record ${i + 1}`}
                type={mx.type}
                host="@"
                value={mx.value}
                priority={mx.priority}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
