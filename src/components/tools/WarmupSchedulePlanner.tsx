"use client";

import { useState, useMemo } from "react";
import { CalendarClock, AlertTriangle, CheckCircle2 } from "lucide-react";

interface DaySchedule {
  readonly day: number;
  readonly date: string;
  readonly volume: number;
  readonly phase: "ramp" | "building" | "ready";
  readonly risk: "low" | "medium" | "safe";
}

function generateSchedule(
  mailboxCount: number,
  targetVolume: number,
  startDate: string,
): readonly DaySchedule[] {
  const start = new Date(startDate || Date.now());
  const days: DaySchedule[] = [];

  for (let d = 1; d <= 28; d++) {
    const date = new Date(start);
    date.setDate(date.getDate() + d - 1);

    let volume: number;
    let phase: DaySchedule["phase"];
    let risk: DaySchedule["risk"];

    if (d <= 7) {
      volume = Math.min(Math.round(5 + (d - 1) * 2), targetVolume);
      phase = "ramp";
      risk = "low";
    } else if (d <= 14) {
      volume = Math.min(Math.round(15 + (d - 7) * 3), targetVolume);
      phase = "ramp";
      risk = "low";
    } else if (d <= 21) {
      volume = Math.min(Math.round(25 + (d - 14) * 2), targetVolume);
      phase = "building";
      risk = "medium";
    } else {
      volume = targetVolume;
      phase = "ready";
      risk = "safe";
    }

    days.push({
      day: d,
      date: date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
      volume,
      phase,
      risk,
    });
  }

  return days;
}

const PHASE_COLORS = {
  ramp: "bg-blue-100 text-blue-700",
  building: "bg-yellow-100 text-yellow-700",
  ready: "bg-green-100 text-green-700",
} as const;

const RISK_COLORS = {
  low: "text-green-600",
  medium: "text-yellow-600",
  safe: "text-green-600",
} as const;

export function WarmupSchedulePlanner(): React.JSX.Element {
  const [mailboxCount, setMailboxCount] = useState(50);
  const [targetVolume, setTargetVolume] = useState(30);
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    return d.toISOString().split("T")[0];
  });

  const schedule = useMemo(
    () => generateSchedule(mailboxCount, targetVolume, startDate),
    [mailboxCount, targetVolume, startDate],
  );

  const readyDate = schedule.find((d) => d.phase === "ready")?.date ?? "Day 22+";
  const totalWarmupEmails = schedule.reduce((sum, d) => sum + d.volume * mailboxCount, 0);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Inputs */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 font-bold text-text-primary">
          <CalendarClock size={18} className="text-brand" /> Configure Your Warmup
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="wm-count" className="mb-1.5 block text-sm font-medium text-text-primary">
              Number of mailboxes
            </label>
            <input
              id="wm-count"
              type="number"
              value={mailboxCount}
              onChange={(e) => setMailboxCount(Math.max(1, Number(e.target.value)))}
              min={1}
              max={5000}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
          <div>
            <label htmlFor="wm-target" className="mb-1.5 block text-sm font-medium text-text-primary">
              Target volume/mailbox/day
            </label>
            <input
              id="wm-target"
              type="number"
              value={targetVolume}
              onChange={(e) => setTargetVolume(Math.max(5, Math.min(100, Number(e.target.value))))}
              min={5}
              max={100}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
          <div>
            <label htmlFor="wm-start" className="mb-1.5 block text-sm font-medium text-text-primary">
              Start date
            </label>
            <input
              id="wm-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-center">
          <CheckCircle2 size={20} className="mx-auto mb-2 text-green-600" />
          <p className="text-sm font-medium text-text-secondary">Safe to Send Date</p>
          <p className="text-lg font-bold text-green-700">{readyDate}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm">
          <p className="text-sm font-medium text-text-secondary">Total Warmup Emails</p>
          <p className="text-lg font-bold text-text-primary">{totalWarmupEmails.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm">
          <p className="text-sm font-medium text-text-secondary">Full Volume Date</p>
          <p className="text-lg font-bold text-brand">Day 22 ({targetVolume}/mailbox/day)</p>
        </div>
      </div>

      {/* Calendar Table */}
      <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="px-4 py-3 text-left font-semibold text-text-primary">Day</th>
              <th className="px-4 py-3 text-left font-semibold text-text-primary">Date</th>
              <th className="px-4 py-3 text-right font-semibold text-text-primary">Per Mailbox</th>
              <th className="px-4 py-3 text-right font-semibold text-text-primary">Total ({mailboxCount} mbx)</th>
              <th className="px-4 py-3 text-center font-semibold text-text-primary">Phase</th>
              <th className="px-4 py-3 text-center font-semibold text-text-primary">Risk</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((day) => (
              <tr key={day.day} className="border-b border-gray-50 transition-colors hover:bg-blue-50/30">
                <td className="px-4 py-2.5 font-medium text-text-primary">{day.day}</td>
                <td className="px-4 py-2.5 text-text-secondary">{day.date}</td>
                <td className="px-4 py-2.5 text-right font-semibold text-brand">{day.volume}</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">{(day.volume * mailboxCount).toLocaleString()}</td>
                <td className="px-4 py-2.5 text-center">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${PHASE_COLORS[day.phase]}`}>
                    {day.phase === "ramp" ? "Ramping" : day.phase === "building" ? "Building" : "Ready"}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-center">
                  <span className={`text-xs font-medium ${RISK_COLORS[day.risk]}`}>
                    {day.risk === "safe" ? "✓ Safe" : day.risk === "low" ? "Low" : "Medium"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tips */}
      <div className="mt-6 rounded-xl bg-brand-navy p-6 text-white">
        <h4 className="mb-3 flex items-center gap-2 font-bold">
          <AlertTriangle size={16} className="text-yellow-400" /> Warmup Best Practices
        </h4>
        <ul className="space-y-2 text-sm text-white/80">
          <li>• <strong className="text-white">Never skip warmup.</strong> Sending 30+ emails/day from a new mailbox will get you flagged immediately.</li>
          <li>• <strong className="text-white">Monitor bounces daily.</strong> If bounce rate exceeds 5%, reduce volume and investigate.</li>
          <li>• <strong className="text-white">Use warmup tools</strong> that send and reply to real emails — not just inbox placement tests.</li>
          <li>• <strong className="text-white">coldBirds automates this entirely</strong> with 3-tier warmup cascade and 11 configurable parameters per mailbox.</li>
        </ul>
      </div>
    </div>
  );
}
