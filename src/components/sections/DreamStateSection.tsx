import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { DREAM_STATE_CONTENT } from "@/config/content";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";

const TIMELINE = [
  { day: "Day 1", text: "Mailboxes provisioned, DNS configured, warmup started", color: "text-brand" },
  { day: "Day 14", text: "First mailboxes clear warmup threshold, health monitoring active", color: "text-brand" },
  { day: "Day 30", text: "Warmup has run for weeks on your mailboxes. You check health in one dashboard", color: "text-green-600" },
  { day: "Day 90", text: "Add mailboxes and clients from the same dashboard as you grow", color: "text-green-600" },
  { day: "Day 365", text: "The infrastructure you stopped thinking about. It just works.", color: "text-green-700" },
];

export function DreamStateSection(): React.JSX.Element {
  return (
    <Section className="bg-gradient-to-b from-white to-brand/5 py-24">
      <Container>
        <div className="reveal mx-auto max-w-3xl text-center">
          {/* Sparkle badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2">
            <Sparkles size={16} className="text-green-500" />
            <span className="text-sm font-semibold text-green-700">
              {DREAM_STATE_CONTENT.badge}
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-[2.75rem]">
            {DREAM_STATE_CONTENT.title}{" "}
            <span className="text-brand">{DREAM_STATE_CONTENT.titleHighlight}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            {DREAM_STATE_CONTENT.subtitle}
          </p>
        </div>

        {/* Compounding Timeline */}
        <div className="reveal mx-auto mt-16 max-w-2xl">
          {TIMELINE.map((item, index) => (
            <div key={item.day} className="relative flex gap-5 pb-8 last:pb-0">
              {/* Connector */}
              {index < TIMELINE.length - 1 && (
                <div className="absolute left-[1.375rem] top-10 h-full w-px bg-gradient-to-b from-brand/30 to-green-500/30" />
              )}

              {/* Dot */}
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                index === TIMELINE.length - 1
                  ? "bg-green-600 text-white shadow-lg shadow-green-200"
                  : "bg-brand/10 text-brand"
              }`}>
                {index === TIMELINE.length - 1 ? (
                  <TrendingUp size={18} />
                ) : (
                  <ArrowRight size={16} />
                )}
              </div>

              {/* Content */}
              <div className="pt-2">
                <span className={`text-sm font-bold ${item.color}`}>
                  {item.day}
                </span>
                <p className="mt-0.5 text-sm leading-relaxed text-gray-700">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dream Snapshot */}
        <div className="stagger-children mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3">
          {DREAM_STATE_CONTENT.snapshots.map((snap) => (
            <div
              key={snap.label}
              className="reveal rounded-2xl border border-green-200 bg-green-50/60 p-6 text-center transition-transform duration-300 hover:scale-105 hover:shadow-md"
            >
              <p className="text-3xl font-bold text-green-700">{snap.value}</p>
              <p className="mt-1 text-sm font-medium text-green-800">{snap.label}</p>
              <p className="mt-1 text-xs text-green-600/80">{snap.detail}</p>
            </div>
          ))}
        </div>

        {/* Encouragement line (Blair Warren: encourage their dreams) */}
        <p className="mx-auto mt-10 max-w-xl text-center text-sm font-medium text-gray-600">
          {DREAM_STATE_CONTENT.encouragement}
        </p>
      </Container>
    </Section>
  );
}
