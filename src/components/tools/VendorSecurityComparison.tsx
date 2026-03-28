"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Minus, Filter } from "lucide-react";

type ComplianceStatus = "yes" | "no" | "partial" | "unknown";

interface SecurityCriteria {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly description: string;
}

interface VendorData {
  readonly name: string;
  readonly highlight?: boolean;
  readonly criteria: Record<string, ComplianceStatus>;
}

const CATEGORIES = [
  "All",
  "Certifications",
  "Data Protection",
  "Access Control",
  "Infrastructure",
  "Compliance",
] as const;

const CRITERIA: readonly SecurityCriteria[] = [
  // Certifications
  { id: "soc2-type2", name: "SOC 2 Type II", category: "Certifications", description: "Annual third-party audit of security controls" },
  { id: "iso27001", name: "ISO 27001", category: "Certifications", description: "Information security management certification" },
  { id: "gdpr", name: "GDPR Compliant", category: "Certifications", description: "EU General Data Protection Regulation" },
  { id: "hipaa-adjacent", name: "HIPAA Adjacency", category: "Certifications", description: "Healthcare data handling support" },
  // Data Protection
  { id: "encryption-transit", name: "TLS in Transit", category: "Data Protection", description: "All data encrypted with TLS 1.2+ in transit" },
  { id: "encryption-rest", name: "AES-256 at Rest", category: "Data Protection", description: "Data encrypted at rest with AES-256" },
  { id: "dpa", name: "DPA Available", category: "Data Protection", description: "Data Processing Agreement for EU customers" },
  { id: "data-residency", name: "EU Data Residency", category: "Data Protection", description: "Option to store data in EU region" },
  { id: "data-deletion", name: "Data Deletion on Request", category: "Data Protection", description: "Delete all customer data upon request" },
  // Access Control
  { id: "sso", name: "SSO / SAML", category: "Access Control", description: "Single Sign-On integration" },
  { id: "rbac", name: "Role-Based Access (RBAC)", category: "Access Control", description: "Granular role and permission management" },
  { id: "mfa", name: "Multi-Factor Auth", category: "Access Control", description: "MFA support for all user accounts" },
  { id: "audit-logs", name: "Audit Logs", category: "Access Control", description: "Comprehensive activity logging" },
  { id: "api-keys", name: "Scoped API Keys", category: "Access Control", description: "Fine-grained API key permissions" },
  // Infrastructure
  { id: "uptime-sla", name: "99.9%+ Uptime SLA", category: "Infrastructure", description: "Contractual uptime guarantee" },
  { id: "dedicated-ips", name: "Dedicated IPs", category: "Infrastructure", description: "Isolated sending IPs per customer" },
  { id: "domain-isolation", name: "Domain Isolation", category: "Infrastructure", description: "1:1:1 mailbox:domain:IP isolation" },
  { id: "redundancy", name: "Multi-Region Redundancy", category: "Infrastructure", description: "Infrastructure across multiple regions" },
  { id: "status-page", name: "Public Status Page", category: "Infrastructure", description: "Real-time system status transparency" },
  // Compliance
  { id: "can-spam", name: "CAN-SPAM Tools", category: "Compliance", description: "Built-in unsubscribe and compliance features" },
  { id: "casl", name: "CASL Support", category: "Compliance", description: "Canadian anti-spam law compliance" },
  { id: "vendor-risk", name: "Vendor Risk Packet", category: "Compliance", description: "Pre-packaged security questionnaire responses" },
  { id: "pen-test", name: "Annual Pen Test", category: "Compliance", description: "Third-party penetration testing" },
  { id: "bug-bounty", name: "Bug Bounty Program", category: "Compliance", description: "Responsible disclosure program" },
  { id: "breach-notification", name: "Breach Notification (<72hr)", category: "Compliance", description: "Breach notification within 72 hours" },
];

const VENDORS: readonly VendorData[] = [
  {
    name: "coldBirds",
    highlight: true,
    criteria: {
      "soc2-type2": "yes", "iso27001": "partial", "gdpr": "yes", "hipaa-adjacent": "partial",
      "encryption-transit": "yes", "encryption-rest": "yes", "dpa": "yes", "data-residency": "yes", "data-deletion": "yes",
      "sso": "yes", "rbac": "yes", "mfa": "yes", "audit-logs": "yes", "api-keys": "yes",
      "uptime-sla": "yes", "dedicated-ips": "yes", "domain-isolation": "yes", "redundancy": "yes", "status-page": "yes",
      "can-spam": "yes", "casl": "yes", "vendor-risk": "yes", "pen-test": "yes", "bug-bounty": "partial", "breach-notification": "yes",
    },
  },
  {
    name: "Maildoso",
    criteria: {
      "soc2-type2": "no", "iso27001": "no", "gdpr": "partial", "hipaa-adjacent": "no",
      "encryption-transit": "yes", "encryption-rest": "unknown", "dpa": "no", "data-residency": "no", "data-deletion": "partial",
      "sso": "no", "rbac": "partial", "mfa": "no", "audit-logs": "no", "api-keys": "partial",
      "uptime-sla": "no", "dedicated-ips": "no", "domain-isolation": "no", "redundancy": "unknown", "status-page": "no",
      "can-spam": "partial", "casl": "no", "vendor-risk": "no", "pen-test": "unknown", "bug-bounty": "no", "breach-notification": "unknown",
    },
  },
  {
    name: "Mailforge",
    criteria: {
      "soc2-type2": "no", "iso27001": "no", "gdpr": "partial", "hipaa-adjacent": "no",
      "encryption-transit": "yes", "encryption-rest": "unknown", "dpa": "no", "data-residency": "no", "data-deletion": "partial",
      "sso": "no", "rbac": "no", "mfa": "no", "audit-logs": "no", "api-keys": "yes",
      "uptime-sla": "no", "dedicated-ips": "no", "domain-isolation": "no", "redundancy": "unknown", "status-page": "no",
      "can-spam": "no", "casl": "no", "vendor-risk": "no", "pen-test": "unknown", "bug-bounty": "no", "breach-notification": "unknown",
    },
  },
  {
    name: "Instantly",
    criteria: {
      "soc2-type2": "partial", "iso27001": "no", "gdpr": "yes", "hipaa-adjacent": "no",
      "encryption-transit": "yes", "encryption-rest": "yes", "dpa": "yes", "data-residency": "no", "data-deletion": "yes",
      "sso": "partial", "rbac": "yes", "mfa": "yes", "audit-logs": "partial", "api-keys": "yes",
      "uptime-sla": "partial", "dedicated-ips": "no", "domain-isolation": "no", "redundancy": "yes", "status-page": "yes",
      "can-spam": "yes", "casl": "partial", "vendor-risk": "partial", "pen-test": "unknown", "bug-bounty": "no", "breach-notification": "partial",
    },
  },
  {
    name: "ScaledMail",
    criteria: {
      "soc2-type2": "no", "iso27001": "no", "gdpr": "partial", "hipaa-adjacent": "no",
      "encryption-transit": "yes", "encryption-rest": "unknown", "dpa": "no", "data-residency": "no", "data-deletion": "partial",
      "sso": "no", "rbac": "no", "mfa": "no", "audit-logs": "no", "api-keys": "partial",
      "uptime-sla": "no", "dedicated-ips": "no", "domain-isolation": "no", "redundancy": "unknown", "status-page": "no",
      "can-spam": "partial", "casl": "no", "vendor-risk": "no", "pen-test": "unknown", "bug-bounty": "no", "breach-notification": "unknown",
    },
  },
];

function StatusCell({ status }: { readonly status: ComplianceStatus }): React.JSX.Element {
  switch (status) {
    case "yes":
      return <CheckCircle2 size={16} className="mx-auto text-green-600" />;
    case "no":
      return <XCircle size={16} className="mx-auto text-red-400" />;
    case "partial":
      return <Minus size={16} className="mx-auto text-yellow-500" />;
    default:
      return <span className="block text-center text-xs text-text-muted">?</span>;
  }
}

export function VendorSecurityComparison(): React.JSX.Element {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredCriteria = selectedCategory === "All"
    ? CRITERIA
    : CRITERIA.filter((c) => c.category === selectedCategory);

  // Score per vendor
  const scores = VENDORS.map((v) => {
    let total = 0;
    let max = 0;
    for (const c of CRITERIA) {
      max += 1;
      const s = v.criteria[c.id];
      if (s === "yes") total += 1;
      else if (s === "partial") total += 0.5;
    }
    return { name: v.name, score: Math.round((total / max) * 100), highlight: v.highlight };
  });

  return (
    <div className="mx-auto max-w-6xl">
      {/* Info */}
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          <strong>Note:</strong> Compliance data is based on publicly available information, vendor documentation,
          and security questionnaires as of 2025. Entries marked with &quot;?&quot; indicate unverified or
          unpublished data. Contact vendors directly for the most current information.
        </p>
      </div>

      {/* Score Summary */}
      <div className="mb-6 grid gap-3 sm:grid-cols-5">
        {scores.map((s) => (
          <div
            key={s.name}
            className={`rounded-xl border p-4 text-center ${s.highlight ? "border-brand/30 bg-brand/5" : "border-gray-200 bg-white"}`}
          >
            <p className={`text-2xl font-bold ${s.highlight ? "text-brand" : s.score >= 70 ? "text-green-600" : s.score >= 40 ? "text-yellow-600" : "text-red-600"}`}>
              {s.score}%
            </p>
            <p className={`text-xs font-medium ${s.highlight ? "text-brand-dark" : "text-text-secondary"}`}>{s.name}</p>
          </div>
        ))}
      </div>

      {/* Category Filter */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Filter size={14} className="text-text-muted" />
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-brand text-white"
                : "bg-gray-100 text-text-secondary hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Comparison Matrix */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="sticky left-0 bg-gray-50 px-4 py-3 text-left font-semibold text-text-primary">
                Criteria
              </th>
              {VENDORS.map((v) => (
                <th
                  key={v.name}
                  className={`px-3 py-3 text-center font-semibold ${v.highlight ? "text-brand" : "text-text-primary"}`}
                >
                  {v.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredCriteria.map((c, i) => {
              const isNewCategory = i === 0 || filteredCriteria[i - 1].category !== c.category;
              return (
                <>
                  {isNewCategory && selectedCategory === "All" && (
                    <tr key={`cat-${c.category}`} className="bg-gray-50/50">
                      <td colSpan={VENDORS.length + 1} className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-text-muted">
                        {c.category}
                      </td>
                    </tr>
                  )}
                  <tr key={c.id} className="border-b border-gray-50 transition-colors hover:bg-blue-50/30">
                    <td className="sticky left-0 bg-white px-4 py-2.5" title={c.description}>
                      <span className="text-text-secondary">{c.name}</span>
                    </td>
                    {VENDORS.map((v) => (
                      <td key={v.name} className="px-3 py-2.5">
                        <StatusCell status={v.criteria[c.id] ?? "unknown"} />
                      </td>
                    ))}
                  </tr>
                </>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-text-muted">
        <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-green-600" /> Yes</span>
        <span className="flex items-center gap-1"><Minus size={12} className="text-yellow-500" /> Partial</span>
        <span className="flex items-center gap-1"><XCircle size={12} className="text-red-400" /> No</span>
        <span>? = Unverified</span>
      </div>
    </div>
  );
}
