"use client";

import { useState, useMemo } from "react";
import { TrendingUp, TrendingDown, DollarSign, Clock, Users } from "lucide-react";

interface Inputs {
  clients: number;
  mailboxesPerClient: number;
  infraCostPerMailbox: number;
  monthlyFeePerClient: number;
  opsHoursPerClient: number;
  hourlyRate: number;
}

const COLDBIRDS_COST_PER_MAILBOX = 3.5;

export function AgencyProfitCalculator(): React.JSX.Element {
  const [inputs, setInputs] = useState<Inputs>({
    clients: 10,
    mailboxesPerClient: 30,
    infraCostPerMailbox: 5,
    monthlyFeePerClient: 2500,
    opsHoursPerClient: 8,
    hourlyRate: 35,
  });

  const update = (field: keyof Inputs, value: number): void => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const metrics = useMemo(() => {
    const totalMailboxes = inputs.clients * inputs.mailboxesPerClient;
    const totalInfraCost = totalMailboxes * inputs.infraCostPerMailbox;
    const totalOpsCost = inputs.clients * inputs.opsHoursPerClient * inputs.hourlyRate;
    const totalCost = totalInfraCost + totalOpsCost;
    const totalRevenue = inputs.clients * inputs.monthlyFeePerClient;
    const totalProfit = totalRevenue - totalCost;
    const overallMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

    const perClientInfra = inputs.mailboxesPerClient * inputs.infraCostPerMailbox;
    const perClientOps = inputs.opsHoursPerClient * inputs.hourlyRate;
    const perClientCost = perClientInfra + perClientOps;
    const perClientProfit = inputs.monthlyFeePerClient - perClientCost;
    const perClientMargin = inputs.monthlyFeePerClient > 0 ? (perClientProfit / inputs.monthlyFeePerClient) * 100 : 0;
    const effectiveHourly = inputs.opsHoursPerClient > 0 ? perClientProfit / inputs.opsHoursPerClient : 0;

    // Breakeven clients
    const fixedOverhead = 500; // assumed monthly fixed overhead (tools, software)
    const breakevenClients = perClientProfit > 0 ? Math.ceil(fixedOverhead / perClientProfit) : Infinity;

    // coldBirds comparison
    const cbInfraCost = totalMailboxes * COLDBIRDS_COST_PER_MAILBOX;
    // coldBirds includes dedicated VA, saving ~4 hrs/client
    const cbSavedHours = Math.min(4, inputs.opsHoursPerClient) * inputs.clients;
    const cbOpsCost = inputs.clients * Math.max(0, inputs.opsHoursPerClient - 4) * inputs.hourlyRate;
    const cbTotalCost = cbInfraCost + cbOpsCost;
    const cbProfit = totalRevenue - cbTotalCost;
    const cbMargin = totalRevenue > 0 ? (cbProfit / totalRevenue) * 100 : 0;
    const cbSavings = cbProfit - totalProfit;

    return {
      totalMailboxes,
      totalRevenue,
      totalCost,
      totalProfit,
      overallMargin,
      perClientCost,
      perClientProfit,
      perClientMargin,
      effectiveHourly,
      breakevenClients,
      cbMargin,
      cbSavings,
      cbSavedHours,
    };
  }, [inputs]);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Inputs */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <InputField label="Number of clients" value={inputs.clients} min={1} max={200} onChange={(v) => update("clients", v)} icon={<Users size={16} className="text-brand" />} />
        <InputField label="Mailboxes per client" value={inputs.mailboxesPerClient} min={5} max={500} onChange={(v) => update("mailboxesPerClient", v)} icon={<Users size={16} className="text-brand" />} />
        <InputField label="Infra cost/mailbox ($)" value={inputs.infraCostPerMailbox} min={0.5} max={20} step={0.5} onChange={(v) => update("infraCostPerMailbox", v)} icon={<DollarSign size={16} className="text-brand" />} />
        <InputField label="Monthly fee/client ($)" value={inputs.monthlyFeePerClient} min={500} max={25000} step={100} onChange={(v) => update("monthlyFeePerClient", v)} icon={<DollarSign size={16} className="text-brand" />} />
        <InputField label="Ops hours/client/month" value={inputs.opsHoursPerClient} min={0} max={40} onChange={(v) => update("opsHoursPerClient", v)} icon={<Clock size={16} className="text-brand" />} />
        <InputField label="Your hourly rate ($)" value={inputs.hourlyRate} min={10} max={200} step={5} onChange={(v) => update("hourlyRate", v)} icon={<DollarSign size={16} className="text-brand" />} />
      </div>

      {/* Key Metrics */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Per-Client Profit"
          value={`$${metrics.perClientProfit.toLocaleString("en-US", { maximumFractionDigits: 0 })}`}
          sub={`${metrics.perClientMargin.toFixed(1)}% margin`}
          trend={metrics.perClientProfit > 0}
        />
        <MetricCard
          label="Monthly Profit"
          value={`$${metrics.totalProfit.toLocaleString("en-US", { maximumFractionDigits: 0 })}`}
          sub={`${metrics.overallMargin.toFixed(1)}% overall margin`}
          trend={metrics.totalProfit > 0}
        />
        <MetricCard
          label="Effective Hourly"
          value={`$${metrics.effectiveHourly.toFixed(0)}/hr`}
          sub="per-client profit ÷ ops hours"
          trend={metrics.effectiveHourly > inputs.hourlyRate}
        />
        <MetricCard
          label="Breakeven"
          value={metrics.breakevenClients === Infinity ? "N/A" : `${metrics.breakevenClients} clients`}
          sub="to cover $500/mo fixed overhead"
          trend={metrics.breakevenClients <= 3}
        />
      </div>

      {/* Per Client Breakdown */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-text-primary">Per-Client Cost Breakdown</h3>
        <div className="space-y-3">
          <BarItem label="Infrastructure" amount={inputs.mailboxesPerClient * inputs.infraCostPerMailbox} max={inputs.monthlyFeePerClient} color="bg-orange-400" />
          <BarItem label="Ops Labor" amount={inputs.opsHoursPerClient * inputs.hourlyRate} max={inputs.monthlyFeePerClient} color="bg-blue-400" />
          <BarItem label="Profit" amount={Math.max(0, metrics.perClientProfit)} max={inputs.monthlyFeePerClient} color="bg-green-500" />
          <div className="mt-2 flex justify-between border-t border-gray-100 pt-2">
            <span className="text-sm font-medium text-text-primary">Client Fee</span>
            <span className="text-sm font-bold text-text-primary">${inputs.monthlyFeePerClient.toLocaleString()}/mo</span>
          </div>
        </div>
      </div>

      {/* coldBirds Savings */}
      <div className="rounded-xl border-2 border-brand/20 bg-brand/5 p-6">
        <h3 className="mb-3 text-lg font-semibold text-brand-dark">With coldBirds</h3>
        <p className="mb-4 text-sm text-text-secondary">
          At ${COLDBIRDS_COST_PER_MAILBOX}/mailbox with included VA support (saves ~4 hrs/client/mo):
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-brand">{metrics.cbMargin.toFixed(1)}%</p>
            <p className="text-xs text-text-muted">Projected margin</p>
          </div>
          <div className="rounded-lg bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-green-600">
              +${metrics.cbSavings > 0 ? metrics.cbSavings.toLocaleString("en-US", { maximumFractionDigits: 0 }) : "0"}
            </p>
            <p className="text-xs text-text-muted">Extra profit/mo</p>
          </div>
          <div className="rounded-lg bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-brand-dark">{metrics.cbSavedHours}h</p>
            <p className="text-xs text-text-muted">Ops hours saved/mo</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  icon,
}: {
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly step?: number;
  readonly onChange: (v: number) => void;
  readonly icon: React.ReactNode;
}): React.JSX.Element {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-text-secondary">
        {icon} {label}
      </label>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
    </div>
  );
}

function MetricCard({
  label,
  value,
  sub,
  trend,
}: {
  readonly label: string;
  readonly value: string;
  readonly sub: string;
  readonly trend: boolean;
}): React.JSX.Element {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs font-medium text-text-muted">{label}</span>
        {trend ? <TrendingUp size={14} className="text-green-500" /> : <TrendingDown size={14} className="text-red-400" />}
      </div>
      <p className="text-xl font-bold text-text-primary">{value}</p>
      <p className="mt-0.5 text-xs text-text-muted">{sub}</p>
    </div>
  );
}

function BarItem({
  label,
  amount,
  max,
  color,
}: {
  readonly label: string;
  readonly amount: number;
  readonly max: number;
  readonly color: string;
}): React.JSX.Element {
  const pct = max > 0 ? Math.min(100, (amount / max) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span className="text-text-secondary">{label}</span>
        <span className="font-medium text-text-primary">${amount.toFixed(0)}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
