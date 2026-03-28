"use client";

import { useState, useMemo } from "react";
import { TrendingUp, DollarSign, Target, Clock } from "lucide-react";

export function RoiCalculator(): React.JSX.Element {
  const [mailboxes, setMailboxes] = useState(50);
  const [costPerMailbox, setCostPerMailbox] = useState(3.5);
  const [emailsPerDay, setEmailsPerDay] = useState(30);
  const [openRate, setOpenRate] = useState(45);
  const [replyRate, setReplyRate] = useState(3);
  const [meetingRate, setMeetingRate] = useState(30);
  const [avgDealSize, setAvgDealSize] = useState(5000);

  const results = useMemo(() => {
    const monthlyCost = mailboxes * costPerMailbox;
    const monthlyEmails = mailboxes * emailsPerDay * 22;
    const monthlyReplies = Math.round(monthlyEmails * (replyRate / 100));
    const monthlyMeetings = Math.round(monthlyReplies * (meetingRate / 100));
    const monthlyRevenue = monthlyMeetings * avgDealSize * 0.25; // 25% close rate assumption
    const monthlyRoi = monthlyCost > 0 ? ((monthlyRevenue - monthlyCost) / monthlyCost) * 100 : 0;
    const costPerReply = monthlyReplies > 0 ? monthlyCost / monthlyReplies : 0;
    const costPerMeeting = monthlyMeetings > 0 ? monthlyCost / monthlyMeetings : 0;
    const annualRoi = monthlyRoi;
    const paybackDays = monthlyRevenue > 0 ? Math.ceil((monthlyCost / monthlyRevenue) * 30) : 999;

    return {
      monthlyCost,
      monthlyEmails,
      monthlyReplies,
      monthlyMeetings,
      monthlyRevenue,
      monthlyRoi,
      annualRoi,
      costPerReply,
      costPerMeeting,
      paybackDays,
    };
  }, [mailboxes, costPerMailbox, emailsPerDay, replyRate, meetingRate, avgDealSize]);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Inputs */}
        <div className="lg:col-span-2">
          <div className="sticky top-28 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-5 flex items-center gap-2 font-bold text-text-primary">
              <DollarSign size={18} className="text-brand" />
              Your Numbers
            </h3>
            <div className="space-y-4">
              <NumberInput label="Mailboxes" value={mailboxes} onChange={setMailboxes} min={5} max={5000} step={5} />
              <NumberInput label="Cost per mailbox ($/mo)" value={costPerMailbox} onChange={setCostPerMailbox} min={1} max={20} step={0.25} />
              <NumberInput label="Emails per mailbox per day" value={emailsPerDay} onChange={setEmailsPerDay} min={5} max={100} step={5} />
              <NumberInput label="Open rate (%)" value={openRate} onChange={setOpenRate} min={10} max={80} step={1} />
              <NumberInput label="Reply rate (%)" value={replyRate} onChange={setReplyRate} min={0.5} max={15} step={0.5} />
              <NumberInput label="Reply → Meeting rate (%)" value={meetingRate} onChange={setMeetingRate} min={5} max={60} step={5} />
              <NumberInput label="Avg deal size ($)" value={avgDealSize} onChange={setAvgDealSize} min={500} max={100000} step={500} />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-5 lg:col-span-3">
          <h3 className="text-lg font-bold text-text-primary">Your Cold Email ROI</h3>

          {/* Key Metrics */}
          <div className="grid gap-4 sm:grid-cols-2">
            <MetricCard icon={TrendingUp} label="Monthly ROI" value={`${results.monthlyRoi.toFixed(0)}%`} sub={`$${results.monthlyRevenue.toLocaleString()} est. pipeline`} positive={results.monthlyRoi > 0} />
            <MetricCard icon={Clock} label="Payback Period" value={results.paybackDays < 999 ? `${results.paybackDays} days` : "N/A"} sub="Time to recoup infra cost" positive={results.paybackDays <= 30} />
            <MetricCard icon={Target} label="Cost per Meeting" value={results.costPerMeeting > 0 ? `$${results.costPerMeeting.toFixed(2)}` : "N/A"} sub={`${results.monthlyMeetings} meetings/mo`} positive={results.costPerMeeting < 50} />
            <MetricCard icon={DollarSign} label="Cost per Reply" value={results.costPerReply > 0 ? `$${results.costPerReply.toFixed(2)}` : "N/A"} sub={`${results.monthlyReplies} replies/mo`} positive={results.costPerReply < 10} />
          </div>

          {/* Breakdown */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h4 className="mb-4 font-semibold text-text-primary">Full Breakdown</h4>
            <div className="space-y-3 text-sm">
              <Row label="Infrastructure cost" value={`$${results.monthlyCost.toLocaleString()}/mo`} />
              <Row label="Monthly email volume" value={`${results.monthlyEmails.toLocaleString()} emails`} />
              <Row label="Monthly replies" value={`${results.monthlyReplies.toLocaleString()}`} />
              <Row label="Monthly meetings" value={`${results.monthlyMeetings}`} />
              <Row label="Est. monthly pipeline" value={`$${results.monthlyRevenue.toLocaleString()}`} />
              <Row label="Annual infrastructure cost" value={`$${(results.monthlyCost * 12).toLocaleString()}`} />
              <Row label="Annual estimated pipeline" value={`$${(results.monthlyRevenue * 12).toLocaleString()}`} />
            </div>
          </div>

          {/* ROI comparison */}
          <div className="rounded-xl bg-brand-navy p-6 text-white">
            <h4 className="mb-3 font-bold">coldBirds Advantage</h4>
            <p className="text-sm text-white/80">
              With coldBirds at <strong className="text-white">$3.50/mailbox</strong>, your{" "}
              {mailboxes} mailboxes cost <strong className="text-white">${(mailboxes * 3.5).toLocaleString()}/mo</strong>{" "}
              — including DNS automation, 6-hour health monitoring, bulk warmup, and a dedicated VA.
              Most competitors charge $4–6/mailbox PLUS separate tools for warmup and monitoring.
            </p>
            {costPerMailbox > 3.5 && (
              <p className="mt-3 text-sm font-semibold text-brand-accent">
                Switching to coldBirds saves you ${((costPerMailbox - 3.5) * mailboxes).toFixed(0)}/month
                (${((costPerMailbox - 3.5) * mailboxes * 12).toFixed(0)}/year).
              </p>
            )}
          </div>

          <p className="text-xs text-text-muted">
            * Pipeline estimates assume a 25% close rate on meetings. Actual results vary by industry,
            offer, and list quality. ROI typically improves after warmup period (14–21 days).
          </p>
        </div>
      </div>
    </div>
  );
}

function NumberInput({
  label,
  value,
  onChange,
  min,
  max,
  step,
}: {
  readonly label: string;
  readonly value: number;
  readonly onChange: (v: number) => void;
  readonly min: number;
  readonly max: number;
  readonly step: number;
}): React.JSX.Element {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-text-secondary">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (v >= min && v <= max) onChange(v);
        }}
        min={min}
        max={max}
        step={step}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  sub,
  positive,
}: {
  readonly icon: React.ComponentType<{ size?: number; className?: string }>;
  readonly label: string;
  readonly value: string;
  readonly sub: string;
  readonly positive: boolean;
}): React.JSX.Element {
  return (
    <div className={`rounded-xl border p-5 shadow-sm ${positive ? "border-green-200 bg-green-50/50" : "border-gray-200 bg-white"}`}>
      <div className="mb-2 flex items-center gap-2">
        <Icon size={16} className={positive ? "text-green-600" : "text-text-muted"} />
        <span className="text-xs font-medium uppercase tracking-wide text-text-muted">{label}</span>
      </div>
      <p className={`text-2xl font-bold ${positive ? "text-green-700" : "text-text-primary"}`}>{value}</p>
      <p className="mt-1 text-xs text-text-secondary">{sub}</p>
    </div>
  );
}

function Row({ label, value }: { readonly label: string; readonly value: string }): React.JSX.Element {
  return (
    <div className="flex items-center justify-between border-b border-gray-50 pb-2 last:border-0">
      <span className="text-text-secondary">{label}</span>
      <span className="font-medium text-text-primary">{value}</span>
    </div>
  );
}
