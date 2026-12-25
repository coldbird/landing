"use client";

import { useState, useMemo } from "react";
import { Calculator, Mail, Globe, DollarSign, CalendarClock as CalendarIcon } from "lucide-react";

interface CalcResults {
  readonly totalMailboxes: number;
  readonly totalDomains: number;
  readonly dailyEmails: number;
  readonly monthlyCost: number;
  readonly warmupDays: number;
  readonly emailsPerMailboxPerDay: number;
}

const SEQUENCER_PLAN_PRICE = 20;

export function MailboxCalculator(): React.JSX.Element {
  const [sdrCount, setSdrCount] = useState(5);
  const [emailsPerSdr, setEmailsPerSdr] = useState(50);
  const [replyRate, setReplyRate] = useState(3);
  const [targetMeetings, setTargetMeetings] = useState(20);

  const results = useMemo<CalcResults>(() => {
    const dailyEmails = sdrCount * emailsPerSdr;
    // Conservative: 30 emails/day per mailbox after warmup
    const emailsPerMailboxPerDay = 30;
    const totalMailboxes = Math.ceil(dailyEmails / emailsPerMailboxPerDay);
    // Rule of thumb: 1 domain per 3 mailboxes
    const totalDomains = Math.ceil(totalMailboxes / 3);
    // coldBirds is a single $20/month plan; mailbox costs depend on provider and are not included here
    const monthlyCost = SEQUENCER_PLAN_PRICE;
    // 14–21 day warmup
    const warmupDays = totalMailboxes > 100 ? 21 : totalMailboxes > 50 ? 18 : 14;

    return {
      totalMailboxes,
      totalDomains,
      dailyEmails,
      monthlyCost,
      warmupDays,
      emailsPerMailboxPerDay,
    };
  }, [sdrCount, emailsPerSdr]);

  // Derived meeting estimate
  const estimatedReplies = Math.round(results.dailyEmails * (replyRate / 100) * 22);
  const estimatedMeetings = Math.round(estimatedReplies * 0.3);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Inputs */}
        <div className="lg:col-span-2">
          <div className="sticky top-28 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-5 flex items-center gap-2 font-bold text-text-primary">
              <Calculator size={18} className="text-brand" />
              Your Setup
            </h3>

            <div className="space-y-5">
              <SliderInput
                label="Number of SDRs"
                value={sdrCount}
                onChange={setSdrCount}
                min={1}
                max={100}
                step={1}
                unit="SDRs"
              />
              <SliderInput
                label="Emails per SDR per day"
                value={emailsPerSdr}
                onChange={setEmailsPerSdr}
                min={10}
                max={200}
                step={5}
                unit="emails"
              />
              <SliderInput
                label="Expected reply rate"
                value={replyRate}
                onChange={setReplyRate}
                min={1}
                max={15}
                step={0.5}
                unit="%"
              />
              <SliderInput
                label="Target meetings / month"
                value={targetMeetings}
                onChange={setTargetMeetings}
                min={5}
                max={200}
                step={5}
                unit="meetings"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-5 lg:col-span-3">
          <h3 className="text-lg font-bold text-text-primary">Your Recommended Setup</h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <ResultCard icon={Mail} label="Mailboxes Needed" value={`${results.totalMailboxes}`} detail={`At ${results.emailsPerMailboxPerDay} emails/mailbox/day`} accent />
            <ResultCard icon={Globe} label="Domains Needed" value={`${results.totalDomains}`} detail="Rule of thumb: 1 domain per 3 mailboxes" />
            <ResultCard icon={DollarSign} label="coldBirds Plan" value={`$${results.monthlyCost.toLocaleString()}/mo`} detail="One plan, no per-inbox fees. Mailbox costs vary by provider" accent />
            <ResultCard icon={CalendarIcon} label="Warmup Period" value={`${results.warmupDays} days`} detail="Before reaching full send volume" />
          </div>

          {/* Volume Summary */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h4 className="mb-4 font-semibold text-text-primary">Volume Breakdown</h4>
            <div className="space-y-3 text-sm">
              <Row label="Total daily emails" value={`${results.dailyEmails.toLocaleString()} emails/day`} />
              <Row label="Monthly email volume" value={`${(results.dailyEmails * 22).toLocaleString()} emails/month`} />
              <Row label="Estimated monthly replies" value={`~${estimatedReplies} replies`} />
              <Row label="Estimated monthly meetings" value={`~${estimatedMeetings} meetings`} />
              <Row label="Sequencer cost per email" value={`$${(results.monthlyCost / (results.dailyEmails * 22)).toFixed(4)}`} />
              <Row label="Sequencer cost per meeting" value={estimatedMeetings > 0 ? `$${(results.monthlyCost / estimatedMeetings).toFixed(2)}` : "N/A"} />
            </div>
          </div>

          {/* Meeting Gap Alert */}
          {estimatedMeetings < targetMeetings && (
            <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-5">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> At a {replyRate}% reply rate and ~30% reply-to-meeting
                conversion, you&apos;re projected to get ~{estimatedMeetings} meetings/month — below
                your target of {targetMeetings}. Consider increasing your SDR count or emails per SDR.
              </p>
            </div>
          )}

          {/* Ramp Schedule */}
          <div className="rounded-xl bg-brand-navy p-6 text-white">
            <h4 className="mb-4 font-bold">Suggested Ramp-Up Schedule</h4>
            <div className="space-y-2 text-sm text-white/80">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Week 1 (Day 1–7)</span>
                <span className="font-medium text-white">5–10 emails/mailbox/day</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Week 2 (Day 8–14)</span>
                <span className="font-medium text-white">15–20 emails/mailbox/day</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Week 3 (Day 15–21)</span>
                <span className="font-medium text-white">25–30 emails/mailbox/day</span>
              </div>
              <div className="flex justify-between">
                <span>Week 4+ (Day 22+)</span>
                <span className="font-medium text-brand-accent">Full volume: {results.emailsPerMailboxPerDay}/day</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SliderInput({
  label,
  value,
  onChange,
  min,
  max,
  step,
  unit,
}: {
  readonly label: string;
  readonly value: number;
  readonly onChange: (v: number) => void;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly unit: string;
}): React.JSX.Element {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-sm font-medium text-text-primary">{label}</label>
        <span className="text-sm font-semibold text-brand">
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-brand"
      />
      <div className="mt-0.5 flex justify-between text-xs text-text-muted">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

function ResultCard({
  icon: Icon,
  label,
  value,
  detail,
  accent,
}: {
  readonly icon: React.ComponentType<{ size?: number; className?: string }>;
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly accent?: boolean;
}): React.JSX.Element {
  return (
    <div className={`rounded-xl border p-5 ${accent ? "border-brand/20 bg-brand/5" : "border-gray-200 bg-white"} shadow-sm`}>
      <div className="mb-2 flex items-center gap-2">
        <Icon size={16} className={accent ? "text-brand" : "text-text-muted"} />
        <span className="text-xs font-medium uppercase tracking-wide text-text-muted">{label}</span>
      </div>
      <p className={`text-2xl font-bold ${accent ? "text-brand" : "text-text-primary"}`}>{value}</p>
      <p className="mt-1 text-xs text-text-secondary">{detail}</p>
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
