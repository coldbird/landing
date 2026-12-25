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

const STATUS_ORDER: readonly ComplianceStatus[] = ["unknown", "yes", "partial", "no"];
const STATUS_LABEL: Record<ComplianceStatus, string> = {
  unknown: "Not checked",
  yes: "Yes",
  partial: "Partial",
  no: "No",
};

function nextStatus(current: ComplianceStatus): ComplianceStatus {
  return STATUS_ORDER[(STATUS_ORDER.indexOf(current) + 1) % STATUS_ORDER.length];
}

export function VendorSecurityComparison(): React.JSX.Element {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [answers, setAnswers] = useState<Record<string, ComplianceStatus>>({});

  const filteredCriteria = selectedCategory === "All"
    ? CRITERIA
    : CRITERIA.filter((c) => c.category === selectedCategory);

  const answered = CRITERIA.filter((c) => (answers[c.id] ?? "unknown") !== "unknown");
  const points = answered.reduce((sum, c) => {
    const s = answers[c.id];
    return sum + (s === "yes" ? 1 : s === "partial" ? 0.5 : 0);
  }, 0);
  const score = answered.length === 0 ? null : Math.round((points / answered.length) * 100);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          <strong>How to use this:</strong> think of one vendor you are evaluating, then tap each row as you
          get the answer from their security page or sales team: Yes, Partial, No. The score counts only
          the rows you have answered. We do not rate any vendor for you.
        </p>
      </div>

      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 text-center">
        <p className="text-2xl font-bold text-brand">{score === null ? "—" : `${score}%`}</p>
        <p className="text-xs text-text-secondary">
          {answered.length} of {CRITERIA.length} criteria answered
        </p>
      </div>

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

      <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white shadow-sm">
        {filteredCriteria.map((c) => {
          const status = answers[c.id] ?? "unknown";
          return (
            <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-text-primary">{c.name}</p>
                <p className="text-xs text-text-muted">{c.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [c.id]: nextStatus(status) }))}
                aria-label={`${c.name}: ${STATUS_LABEL[status]}. Tap to change.`}
                className="flex min-h-11 w-24 shrink-0 flex-col items-center justify-center rounded-lg border border-gray-200 px-2 py-1 hover:bg-gray-50"
              >
                <StatusCell status={status} />
                <span className="text-[11px] text-text-secondary">{STATUS_LABEL[status]}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
