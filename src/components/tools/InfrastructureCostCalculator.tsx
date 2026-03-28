"use client";

import { useState, useMemo } from "react";
import { CheckCircle2, XCircle, Minus } from "lucide-react";

interface ProviderCost {
  readonly name: string;
  readonly costPerMailbox: number;
  readonly warmupIncluded: boolean;
  readonly healthMonitoring: boolean;
  readonly dnsAutoConfig: boolean;
  readonly dedicatedVa: boolean;
  readonly dedicatedIps: boolean;
  readonly sequencerIntegrations: number;
  readonly warmupToolCost: number;
  readonly monitoringToolCost: number;
  readonly dnsManagementHours: number;
}

const PROVIDERS: readonly ProviderCost[] = [
  {
    name: "coldBirds",
    costPerMailbox: 3.5,
    warmupIncluded: true,
    healthMonitoring: true,
    dnsAutoConfig: true,
    dedicatedVa: true,
    dedicatedIps: true,
    sequencerIntegrations: 10,
    warmupToolCost: 0,
    monitoringToolCost: 0,
    dnsManagementHours: 0,
  },
  {
    name: "Maildoso",
    costPerMailbox: 1.67,
    warmupIncluded: true,
    healthMonitoring: false,
    dnsAutoConfig: true,
    dedicatedVa: false,
    dedicatedIps: false,
    sequencerIntegrations: 4,
    warmupToolCost: 0,
    monitoringToolCost: 29,
    dnsManagementHours: 0,
  },
  {
    name: "Mailforge",
    costPerMailbox: 1.67,
    warmupIncluded: false,
    healthMonitoring: false,
    dnsAutoConfig: true,
    dedicatedVa: false,
    dedicatedIps: false,
    sequencerIntegrations: 2,
    warmupToolCost: 49,
    monitoringToolCost: 29,
    dnsManagementHours: 0,
  },
  {
    name: "Instantly SmartSenders",
    costPerMailbox: 4.0,
    warmupIncluded: true,
    healthMonitoring: true,
    dnsAutoConfig: true,
    dedicatedVa: false,
    dedicatedIps: false,
    sequencerIntegrations: 1,
    warmupToolCost: 0,
    monitoringToolCost: 0,
    dnsManagementHours: 0,
  },
  {
    name: "ScaledMail",
    costPerMailbox: 2.44,
    warmupIncluded: false,
    healthMonitoring: false,
    dnsAutoConfig: true,
    dedicatedVa: false,
    dedicatedIps: false,
    sequencerIntegrations: 3,
    warmupToolCost: 49,
    monitoringToolCost: 29,
    dnsManagementHours: 0,
  },
  {
    name: "DIY (Google Workspace)",
    costPerMailbox: 7.2,
    warmupIncluded: false,
    healthMonitoring: false,
    dnsAutoConfig: false,
    dedicatedVa: false,
    dedicatedIps: false,
    sequencerIntegrations: 0,
    warmupToolCost: 49,
    monitoringToolCost: 29,
    dnsManagementHours: 2,
  },
];

function FeatureIcon({ included }: { readonly included: boolean }): React.JSX.Element {
  return included ? (
    <CheckCircle2 size={16} className="text-green-600" />
  ) : (
    <XCircle size={16} className="text-red-400" />
  );
}

export function InfrastructureCostCalculator(): React.JSX.Element {
  const [mailboxes, setMailboxes] = useState(100);
  const hourlyRate = 25; // assumed ops hourly rate

  const comparisons = useMemo(() => {
    return PROVIDERS.map((p) => {
      const baseCost = p.costPerMailbox * mailboxes;
      const hiddenCosts = p.warmupToolCost + p.monitoringToolCost + (p.dnsManagementHours * hourlyRate);
      const totalMonthly = baseCost + hiddenCosts;
      return { ...p, baseCost, hiddenCosts, totalMonthly };
    });
  }, [mailboxes]);

  const coldBirdsTotal = comparisons[0].totalMonthly;

  return (
    <div className="mx-auto max-w-5xl">
      {/* Input */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="cost-mailboxes" className="mb-1.5 block text-sm font-medium text-text-primary">
              Number of mailboxes
            </label>
            <input
              id="cost-mailboxes"
              type="number"
              value={mailboxes}
              onChange={(e) => setMailboxes(Math.max(5, Number(e.target.value)))}
              min={5}
              max={10000}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
          <p className="text-sm text-text-secondary">
            Comparing monthly costs at <strong>{mailboxes}</strong> mailboxes
          </p>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="px-4 py-3 text-left font-semibold text-text-primary">Provider</th>
              <th className="px-4 py-3 text-right font-semibold text-text-primary">$/mailbox</th>
              <th className="px-4 py-3 text-right font-semibold text-text-primary">Base Cost</th>
              <th className="px-4 py-3 text-right font-semibold text-text-primary">Hidden Costs</th>
              <th className="px-4 py-3 text-right font-semibold text-text-primary">Total/mo</th>
              <th className="px-4 py-3 text-right font-semibold text-text-primary">vs coldBirds</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((c) => {
              const diff = c.totalMonthly - coldBirdsTotal;
              const isColDBirds = c.name === "coldBirds";
              return (
                <tr
                  key={c.name}
                  className={`border-b border-gray-50 transition-colors hover:bg-blue-50/30 ${isColDBirds ? "bg-brand/5" : ""}`}
                >
                  <td className="px-4 py-3">
                    <span className={`font-medium ${isColDBirds ? "text-brand font-bold" : "text-text-primary"}`}>
                      {c.name}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-text-secondary">${c.costPerMailbox.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right text-text-secondary">${c.baseCost.toFixed(0)}</td>
                  <td className="px-4 py-3 text-right text-text-muted">
                    {c.hiddenCosts > 0 ? `+$${c.hiddenCosts.toFixed(0)}` : "—"}
                  </td>
                  <td className={`px-4 py-3 text-right font-bold ${isColDBirds ? "text-brand" : "text-text-primary"}`}>
                    ${c.totalMonthly.toFixed(0)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {isColDBirds ? (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">Baseline</span>
                    ) : diff > 0 ? (
                      <span className="text-red-600 font-medium">+${diff.toFixed(0)}/mo</span>
                    ) : (
                      <span className="text-green-600 font-medium">-${Math.abs(diff).toFixed(0)}/mo</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Feature Comparison */}
      <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="px-4 py-3 text-left font-semibold text-text-primary">Feature</th>
              {PROVIDERS.map((p) => (
                <th key={p.name} className={`px-3 py-3 text-center font-semibold ${p.name === "coldBirds" ? "text-brand" : "text-text-primary"}`}>
                  {p.name === "DIY (Google Workspace)" ? "DIY GWS" : p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <FeatureRow label="Warmup Included" values={PROVIDERS.map((p) => p.warmupIncluded)} />
            <FeatureRow label="Health Monitoring" values={PROVIDERS.map((p) => p.healthMonitoring)} />
            <FeatureRow label="Auto DNS Config" values={PROVIDERS.map((p) => p.dnsAutoConfig)} />
            <FeatureRow label="Dedicated VA (Free)" values={PROVIDERS.map((p) => p.dedicatedVa)} />
            <FeatureRow label="Dedicated IPs" values={PROVIDERS.map((p) => p.dedicatedIps)} />
            <tr className="border-b border-gray-50">
              <td className="px-4 py-2.5 text-text-secondary">Sequencer Integrations</td>
              {PROVIDERS.map((p) => (
                <td key={p.name} className="px-3 py-2.5 text-center font-medium text-text-primary">
                  {p.sequencerIntegrations > 0 ? p.sequencerIntegrations : <Minus size={14} className="mx-auto text-text-muted" />}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Note */}
      <p className="mt-4 text-xs text-text-muted">
        * Pricing based on publicly available data as of 2025. Hidden costs include warmup tools ($49/mo avg),
        monitoring tools ($29/mo avg), and DNS management time at $25/hr. DIY GWS assumes Google Workspace
        Business Starter at $7.20/user/mo. Actual costs may vary by plan and volume.
      </p>
    </div>
  );
}

function FeatureRow({
  label,
  values,
}: {
  readonly label: string;
  readonly values: readonly boolean[];
}): React.JSX.Element {
  return (
    <tr className="border-b border-gray-50">
      <td className="px-4 py-2.5 text-text-secondary">{label}</td>
      {values.map((v, i) => (
        <td key={i} className="px-3 py-2.5 text-center">
          <FeatureIcon included={v} />
        </td>
      ))}
    </tr>
  );
}
