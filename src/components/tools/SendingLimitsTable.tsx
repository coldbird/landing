"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";

interface ProviderLimit {
  readonly provider: string;
  readonly plan: string;
  readonly dailyLimit: string;
  readonly hourlyLimit: string;
  readonly recipientsPerMessage: string;
  readonly smtpRelay: string;
  readonly notes: string;
}

const PROVIDER_LIMITS: readonly ProviderLimit[] = [
  {
    provider: "Google Workspace",
    plan: "Business Starter",
    dailyLimit: "2,000",
    hourlyLimit: "~83/hr (no official limit)",
    recipientsPerMessage: "500 external",
    smtpRelay: "10,000/day (via SMTP relay service)",
    notes: "Rolling 24h window. Limits reset gradually, not all at midnight. Warmup new accounts slowly.",
  },
  {
    provider: "Google Workspace",
    plan: "Business Standard",
    dailyLimit: "2,000",
    hourlyLimit: "~83/hr",
    recipientsPerMessage: "500 external",
    smtpRelay: "10,000/day (via SMTP relay service)",
    notes: "Same sending limits as Starter. Higher storage tiers. SMTP relay supports higher throughput.",
  },
  {
    provider: "Google Workspace",
    plan: "Business Plus",
    dailyLimit: "2,000",
    hourlyLimit: "~83/hr",
    recipientsPerMessage: "500 external",
    smtpRelay: "10,000/day (via SMTP relay service)",
    notes: "Same sending limits. Includes Vault for retention. SMTP relay recommended for volume.",
  },
  {
    provider: "Google Workspace",
    plan: "Enterprise",
    dailyLimit: "2,000",
    hourlyLimit: "~83/hr",
    recipientsPerMessage: "500 external",
    smtpRelay: "10,000/day (configurable)",
    notes: "Custom SMTP relay limits can be negotiated. Contact Google sales for higher throughput.",
  },
  {
    provider: "Gmail (Free)",
    plan: "Free Personal",
    dailyLimit: "500",
    hourlyLimit: "~20/hr",
    recipientsPerMessage: "500",
    smtpRelay: "Not available",
    notes: "Not suitable for cold email. Account suspension risk is very high.",
  },
  {
    provider: "Microsoft 365",
    plan: "Business Basic",
    dailyLimit: "10,000",
    hourlyLimit: "30/min (1,800/hr)",
    recipientsPerMessage: "500 external",
    smtpRelay: "10,000/day (via connectors)",
    notes: "Generous limits but strict rate limiting per minute. Burst sending will trigger throttling.",
  },
  {
    provider: "Microsoft 365",
    plan: "Business Standard",
    dailyLimit: "10,000",
    hourlyLimit: "30/min (1,800/hr)",
    recipientsPerMessage: "500 external",
    smtpRelay: "10,000/day",
    notes: "Same limits as Basic. Desktop Office apps included. Use Send As for alias sending.",
  },
  {
    provider: "Microsoft 365",
    plan: "Business Premium",
    dailyLimit: "10,000",
    hourlyLimit: "30/min (1,800/hr)",
    recipientsPerMessage: "500 external",
    smtpRelay: "10,000/day",
    notes: "Includes Intune + Azure AD P1. No higher sending limits vs. Standard.",
  },
  {
    provider: "Microsoft 365",
    plan: "Enterprise E3/E5",
    dailyLimit: "10,000",
    hourlyLimit: "30/min (1,800/hr)",
    recipientsPerMessage: "500 external",
    smtpRelay: "10,000/day (configurable)",
    notes: "Enterprise support can adjust limits for high-volume senders. Request via support ticket.",
  },
  {
    provider: "Outlook.com",
    plan: "Free",
    dailyLimit: "300",
    hourlyLimit: "30/hr",
    recipientsPerMessage: "100",
    smtpRelay: "Not available",
    notes: "Extremely restrictive. Microsoft aggressively suspends for outbound bulk. Not suitable for cold email.",
  },
  {
    provider: "Zoho Mail",
    plan: "Free",
    dailyLimit: "50",
    hourlyLimit: "10/hr",
    recipientsPerMessage: "10",
    smtpRelay: "Not available",
    notes: "Free tier is for personal use only. Totally impractical for cold email.",
  },
  {
    provider: "Zoho Mail",
    plan: "Workplace",
    dailyLimit: "500–1,000",
    hourlyLimit: "~40/hr",
    recipientsPerMessage: "50 per message",
    smtpRelay: "Limited via ZeptoMail",
    notes: "Paid plans range 500–1,000/day depending on plan tier. ZeptoMail is a separate transactional service.",
  },
  {
    provider: "Yahoo Mail",
    plan: "Free",
    dailyLimit: "500",
    hourlyLimit: "100/hr",
    recipientsPerMessage: "100",
    smtpRelay: "Not available",
    notes: "Aggressive spam filtering. High suspension risk for outbound bulk. Not recommended.",
  },
  {
    provider: "Amazon SES",
    plan: "Sandbox",
    dailyLimit: "200",
    hourlyLimit: "1/second (3,600/hr)",
    recipientsPerMessage: "Verified only",
    smtpRelay: "N/A (IS the relay)",
    notes: "Sandbox requires verified recipients. Request production access for unrestricted sending.",
  },
  {
    provider: "Amazon SES",
    plan: "Production",
    dailyLimit: "50,000+ (scalable)",
    hourlyLimit: "14/second default (50,400/hr)",
    recipientsPerMessage: "50 per API call",
    smtpRelay: "N/A (IS the relay)",
    notes: "Highly scalable. Reputation-based. Bounce rate > 5% or complaints > 0.1% trigger throttling or suspension.",
  },
  {
    provider: "SendGrid",
    plan: "Free",
    dailyLimit: "100",
    hourlyLimit: "~10/hr",
    recipientsPerMessage: "1,000",
    smtpRelay: "Yes",
    notes: "Very limited free tier. Account verification can take days.",
  },
  {
    provider: "SendGrid",
    plan: "Essentials",
    dailyLimit: "100,000/mo (~3,333/day)",
    hourlyLimit: "Not rate-limited (reputation-based)",
    recipientsPerMessage: "1,000",
    smtpRelay: "Yes",
    notes: "Monthly quota, not daily. Reputation-based throttling. Dedicated IP available on Pro plans.",
  },
];

const PROVIDERS = [...new Set(PROVIDER_LIMITS.map((p) => p.provider))];

export function SendingLimitsTable(): React.JSX.Element {
  const [search, setSearch] = useState("");
  const [selectedProvider, setSelectedProvider] = useState<string>("all");

  const filtered = PROVIDER_LIMITS.filter((row) => {
    const matchesProvider =
      selectedProvider === "all" || row.provider === selectedProvider;
    const matchesSearch =
      search === "" ||
      row.provider.toLowerCase().includes(search.toLowerCase()) ||
      row.plan.toLowerCase().includes(search.toLowerCase()) ||
      row.notes.toLowerCase().includes(search.toLowerCase());
    return matchesProvider && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-5xl">
      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="text"
            placeholder="Search by provider, plan, or keyword…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>
        <div className="relative">
          <Filter
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <select
            value={selectedProvider}
            onChange={(e) => setSelectedProvider(e.target.value)}
            className="appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          >
            <option value="all">All Providers</option>
            {PROVIDERS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="mb-4 text-sm text-text-secondary">
        Showing {filtered.length} of {PROVIDER_LIMITS.length} entries
      </p>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="px-4 py-3 text-left font-semibold text-text-primary">
                Provider
              </th>
              <th className="px-4 py-3 text-left font-semibold text-text-primary">
                Plan
              </th>
              <th className="px-4 py-3 text-right font-semibold text-text-primary">
                Daily Limit
              </th>
              <th className="hidden px-4 py-3 text-right font-semibold text-text-primary md:table-cell">
                Hourly Rate
              </th>
              <th className="hidden px-4 py-3 text-right font-semibold text-text-primary lg:table-cell">
                Recipients/Msg
              </th>
              <th className="hidden px-4 py-3 text-right font-semibold text-text-primary xl:table-cell">
                SMTP Relay
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr
                key={`${row.provider}-${row.plan}`}
                className={`border-b border-gray-50 transition-colors hover:bg-blue-50/40 ${
                  i % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                }`}
              >
                <td className="px-4 py-3 font-medium text-text-primary">
                  {row.provider}
                </td>
                <td className="px-4 py-3 text-text-secondary">{row.plan}</td>
                <td className="px-4 py-3 text-right font-semibold text-brand">
                  {row.dailyLimit}
                </td>
                <td className="hidden px-4 py-3 text-right text-text-secondary md:table-cell">
                  {row.hourlyLimit}
                </td>
                <td className="hidden px-4 py-3 text-right text-text-secondary lg:table-cell">
                  {row.recipientsPerMessage}
                </td>
                <td className="hidden px-4 py-3 text-right text-text-secondary xl:table-cell">
                  {row.smtpRelay}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notes Accordion */}
      <div className="mt-6 space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-text-secondary">
          Important Notes
        </h3>
        {filtered.map((row) => (
          <div
            key={`note-${row.provider}-${row.plan}`}
            className="rounded-lg border border-gray-100 bg-white p-4"
          >
            <p className="text-sm">
              <span className="font-semibold text-text-primary">
                {row.provider} ({row.plan}):
              </span>{" "}
              <span className="text-text-secondary">{row.notes}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Cold Email Best Practices */}
      <div className="mt-10 rounded-xl bg-brand-navy p-6 text-white md:p-8">
        <h3 className="mb-4 text-lg font-bold">
          Cold Email Sending Best Practices
        </h3>
        <ul className="space-y-3 text-sm leading-relaxed text-white/80">
          <li className="flex gap-2">
            <span className="shrink-0 text-brand-accent">✓</span>
            <span>
              <strong className="text-white">Stay below 50% of your daily limit.</strong> Sending at
              capacity signals bulk behavior to providers.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="shrink-0 text-brand-accent">✓</span>
            <span>
              <strong className="text-white">Warm new mailboxes for 14–21 days</strong> before
              reaching your target send volume. Start at 5–10 emails/day.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="shrink-0 text-brand-accent">✓</span>
            <span>
              <strong className="text-white">Use multiple mailboxes</strong> — spread volume across
              mailboxes instead of maxing out one.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="shrink-0 text-brand-accent">✓</span>
            <span>
              <strong className="text-white">Monitor delivery rates daily.</strong> A sudden drop
              in opens or increase in bounces means you hit a soft limit.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="shrink-0 text-brand-accent">✓</span>
            <span>
              <strong className="text-white">Use dedicated IPs</strong> — shared IPs pool risk from
              other senders. coldBirds&apos; 1:1:1:3 isolation gives you a dedicated IP per 3 mailboxes.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
