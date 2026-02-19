import { Play } from "lucide-react";

/** Fake dashboard card shown in the hero section as a product preview. */
export function HeroDashboard(): React.JSX.Element {
  return (
    <div className="relative overflow-hidden rounded-xl bg-brand-navy shadow-2xl">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="block h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="block h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <span className="block h-2.5 w-2.5 rounded-full bg-green-400" />
          </div>
          <span className="text-xs font-medium text-white/60">
            Dashboard — Manage your mailbox services
          </span>
        </div>
        <span className="rounded-md bg-brand-accent/20 px-3 py-1 text-[10px] font-semibold text-brand-accent">
          + Add mailbox
        </span>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 gap-3 p-5 md:grid-cols-4">
        <MetricCard label="Active Domains" value="6" change="+2" />
        <MetricCard label="Active Mailboxes" value="1,363" change="+89" />
        <MetricCard label="Total Emails" value="47,291" change="+1.2k" />
        <MetricCard label="Total Billing" value="$650.45" change="-$32" negative />
      </div>

      {/* Stats bar */}
      <div className="flex items-center justify-around border-t border-white/10 px-5 py-3">
        <StatPill label="Sent" value="45,892" />
        <StatPill label="Delivered" value="38,456" />
        <StatPill label="Bounced" value="12,847" />
        <StatPill label="Rate" value="83.8%" />
      </div>

      {/* Play button overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <button
          type="button"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand shadow-lg transition-transform hover:scale-110 md:h-16 md:w-16"
          aria-label="Watch demo"
        >
          <Play size={24} className="ml-0.5 text-white" fill="white" />
        </button>
      </div>
    </div>
  );
}

/* ─── Sub-components (SRP: each renders one metric) ─── */

function MetricCard({
  label,
  value,
  change,
  negative = false,
}: {
  readonly label: string;
  readonly value: string;
  readonly change: string;
  readonly negative?: boolean;
}): React.JSX.Element {
  const changeColor = negative ? "text-red-400" : "text-brand-accent";

  return (
    <div className="rounded-lg bg-white/5 p-3">
      <p className="text-[10px] font-medium tracking-wide text-white/50 uppercase">{label}</p>
      <p className="mt-1 text-lg font-bold text-white">{value}</p>
      <p className={`mt-0.5 text-[10px] font-medium ${changeColor}`}>{change}</p>
      {/* Mini chart line */}
      <div className="mt-2 h-6 w-full">
        <svg viewBox="0 0 100 24" className="h-full w-full" aria-hidden="true">
          <polyline
            points={negative ? "0,6 25,10 50,8 75,16 100,20" : "0,20 25,14 50,16 75,8 100,4"}
            fill="none"
            stroke={negative ? "#f87171" : "#22c55e"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

function StatPill({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}): React.JSX.Element {
  return (
    <div className="text-center">
      <p className="text-xs font-bold text-white">{value}</p>
      <p className="text-[10px] text-white/40">{label}</p>
    </div>
  );
}
