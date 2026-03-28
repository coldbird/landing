"use client";

import { useState, useMemo } from "react";
import { Target, TrendingUp, Mail, Users, Globe, DollarSign, Calendar } from "lucide-react";

interface PlannerInputs {
  revenueTarget: number;
  avgDealSize: number;
  closeRate: number;
  meetingRate: number;
  replyRate: number;
  emailsPerMailboxPerDay: number;
  costPerMailbox: number;
}

interface PlannerResults {
  dealsNeeded: number;
  meetingsNeeded: number;
  repliesNeeded: number;
  emailsNeeded: number;
  emailsPerDay: number;
  mailboxesNeeded: number;
  domainsNeeded: number;
  monthlyCost: number;
  rampWeeks: number;
  sdrsNeeded: number;
}

const DEFAULT_INPUTS: PlannerInputs = {
  revenueTarget: 500000,
  avgDealSize: 25000,
  closeRate: 25,
  meetingRate: 10,
  replyRate: 5,
  emailsPerMailboxPerDay: 30,
  costPerMailbox: 3,
};

function calculate(inputs: PlannerInputs): PlannerResults {
  const {
    revenueTarget, avgDealSize, closeRate, meetingRate,
    replyRate, emailsPerMailboxPerDay, costPerMailbox,
  } = inputs;

  const dealsNeeded = Math.ceil(revenueTarget / Math.max(avgDealSize, 1));
  const meetingsNeeded = Math.ceil(dealsNeeded / Math.max(closeRate / 100, 0.01));
  const repliesNeeded = Math.ceil(meetingsNeeded / Math.max(meetingRate / 100, 0.01));
  const emailsNeeded = Math.ceil(repliesNeeded / Math.max(replyRate / 100, 0.001));

  // Working days per month ≈ 22
  const emailsPerDay = Math.ceil(emailsNeeded / 22);
  const safeEpd = Math.max(emailsPerMailboxPerDay, 1);
  const mailboxesNeeded = Math.ceil(emailsPerDay / safeEpd);
  // 3 mailboxes per domain is a common best practice
  const domainsNeeded = Math.ceil(mailboxesNeeded / 3);
  const monthlyCost = mailboxesNeeded * costPerMailbox;
  // Warm-up takes ~2 weeks, then ramp up
  const rampWeeks = mailboxesNeeded <= 10 ? 2 : mailboxesNeeded <= 50 ? 3 : 4;
  // 1 SDR can manage ~50 mailboxes
  const sdrsNeeded = Math.max(1, Math.ceil(mailboxesNeeded / 50));

  return {
    dealsNeeded, meetingsNeeded, repliesNeeded, emailsNeeded,
    emailsPerDay, mailboxesNeeded, domainsNeeded, monthlyCost,
    rampWeeks, sdrsNeeded,
  };
}

function formatNumber(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toLocaleString();
}

export function LeadVolumeCapacityPlanner(): React.JSX.Element {
  const [inputs, setInputs] = useState<PlannerInputs>(DEFAULT_INPUTS);

  const update = (key: keyof PlannerInputs, value: number): void => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const results = useMemo(() => calculate(inputs), [inputs]);

  return (
    <div className="mx-auto max-w-5xl">
      {/* Info */}
      <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-text-primary">Reverse-engineer your outreach:</strong> Enter your revenue
          target and conversion rates — the calculator works backwards to show exactly how many emails, 
          mailboxes, and domains you need.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-text-primary">
            <Target size={18} className="text-brand" /> Your Goals &amp; Rates
          </h3>

          <InputField
            label="Monthly Revenue Target"
            prefix="$"
            value={inputs.revenueTarget}
            onChange={(v) => update("revenueTarget", v)}
            min={1000}
            max={100000000}
            step={5000}
          />
          <InputField
            label="Average Deal Size"
            prefix="$"
            value={inputs.avgDealSize}
            onChange={(v) => update("avgDealSize", v)}
            min={100}
            max={10000000}
            step={500}
          />
          <InputField
            label="Close Rate (Meeting → Deal)"
            suffix="%"
            value={inputs.closeRate}
            onChange={(v) => update("closeRate", v)}
            min={1}
            max={100}
            step={1}
          />
          <InputField
            label="Meeting Rate (Reply → Meeting)"
            suffix="%"
            value={inputs.meetingRate}
            onChange={(v) => update("meetingRate", v)}
            min={1}
            max={100}
            step={1}
          />
          <InputField
            label="Reply Rate (Email → Reply)"
            suffix="%"
            value={inputs.replyRate}
            onChange={(v) => update("replyRate", v)}
            min={0.5}
            max={50}
            step={0.5}
          />
          <InputField
            label="Emails per Mailbox per Day"
            value={inputs.emailsPerMailboxPerDay}
            onChange={(v) => update("emailsPerMailboxPerDay", v)}
            min={5}
            max={100}
            step={5}
          />
          <InputField
            label="Cost per Mailbox ($/mo)"
            prefix="$"
            value={inputs.costPerMailbox}
            onChange={(v) => update("costPerMailbox", v)}
            min={0}
            max={50}
            step={0.5}
          />
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Funnel */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-text-primary">
              <TrendingUp size={18} className="text-brand" /> Monthly Funnel
            </h3>
            <div className="space-y-3">
              <FunnelRow icon={<Mail size={14} />} label="Emails Sent" value={formatNumber(results.emailsNeeded)} sub={`${formatNumber(results.emailsPerDay)} / day`} />
              <FunnelArrow rate={`${inputs.replyRate}% reply`} />
              <FunnelRow icon={<Mail size={14} />} label="Replies" value={formatNumber(results.repliesNeeded)} />
              <FunnelArrow rate={`${inputs.meetingRate}% book`} />
              <FunnelRow icon={<Users size={14} />} label="Meetings" value={formatNumber(results.meetingsNeeded)} />
              <FunnelArrow rate={`${inputs.closeRate}% close`} />
              <FunnelRow icon={<DollarSign size={14} />} label="Deals" value={formatNumber(results.dealsNeeded)} highlight />
            </div>
          </div>

          {/* Infrastructure */}
          <div className="grid grid-cols-2 gap-3">
            <ResultCard icon={<Mail size={16} />} label="Mailboxes" value={results.mailboxesNeeded.toLocaleString()} />
            <ResultCard icon={<Globe size={16} />} label="Domains" value={results.domainsNeeded.toLocaleString()} sub="3 mailboxes / domain" />
            <ResultCard icon={<DollarSign size={16} />} label="Monthly Cost" value={`$${results.monthlyCost.toLocaleString()}`} sub="infrastructure only" />
            <ResultCard icon={<Users size={16} />} label="SDRs Needed" value={results.sdrsNeeded.toLocaleString()} sub="@ 50 mailboxes each" />
            <ResultCard icon={<Calendar size={16} />} label="Ramp Time" value={`${results.rampWeeks} weeks`} sub="incl. warm-up" className="col-span-2" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Sub-components ──────────────────────────────────────── */

function InputField({
  label, prefix, suffix, value, onChange, min, max, step,
}: {
  readonly label: string;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly value: number;
  readonly onChange: (v: number) => void;
  readonly min: number;
  readonly max: number;
  readonly step: number;
}): React.JSX.Element {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-text-muted">{label}</label>
      <div className="flex items-center gap-1.5">
        {prefix && <span className="text-sm font-medium text-text-muted">{prefix}</span>}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        {suffix && <span className="text-sm font-medium text-text-muted">{suffix}</span>}
      </div>
    </div>
  );
}

function FunnelRow({
  icon, label, value, sub, highlight,
}: {
  readonly icon: React.ReactNode;
  readonly label: string;
  readonly value: string;
  readonly sub?: string;
  readonly highlight?: boolean;
}): React.JSX.Element {
  return (
    <div className={`flex items-center justify-between rounded-lg px-3 py-2 ${highlight ? "bg-brand/10 ring-1 ring-brand/20" : "bg-gray-50"}`}>
      <span className="flex items-center gap-2 text-sm text-text-secondary">
        {icon} {label}
      </span>
      <div className="text-right">
        <span className={`text-sm font-bold ${highlight ? "text-brand" : "text-text-primary"}`}>{value}</span>
        {sub && <span className="ml-1.5 text-xs text-text-muted">{sub}</span>}
      </div>
    </div>
  );
}

function FunnelArrow({ rate }: { readonly rate: string }): React.JSX.Element {
  return (
    <div className="flex items-center justify-center">
      <span className="text-[10px] text-text-muted">↓ {rate}</span>
    </div>
  );
}

function ResultCard({
  icon, label, value, sub, className = "",
}: {
  readonly icon: React.ReactNode;
  readonly label: string;
  readonly value: string;
  readonly sub?: string;
  readonly className?: string;
}): React.JSX.Element {
  return (
    <div className={`rounded-xl border border-gray-200 bg-white p-4 shadow-sm ${className}`}>
      <div className="mb-1 flex items-center gap-1.5 text-text-muted">{icon}<span className="text-xs">{label}</span></div>
      <p className="text-xl font-bold text-text-primary">{value}</p>
      {sub && <p className="text-[10px] text-text-muted">{sub}</p>}
    </div>
  );
}
