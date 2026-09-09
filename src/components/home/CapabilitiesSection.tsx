import { BookOpen, Code2, KeyRound, Webhook } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OUTCOME_ICON_MAP } from "@/components/home/shared/icon-map";
import { getPillar } from "@/config/home-content";
import { CTA_LINKS } from "@/config/site";
import type { FeaturePillarData } from "@/types/home";

/** The four pillars condensed from full sections into compact bento cards. */
const CAPABILITY_IDS = [
  "safe-sending",
  "deliverability",
  "list-hygiene",
  "analytics",
] as const;

interface DevBullet {
  readonly icon: LucideIcon;
  readonly label: string;
}

/** Developer/API proof — folded in from the former DevPlatform section. */
const DEV_BULLETS: readonly DevBullet[] = [
  { icon: Code2, label: "REST API v1 + OpenAPI docs" },
  { icon: Webhook, label: "Typed webhooks" },
  { icon: KeyRound, label: "MCP server — 40 tools" },
  { icon: BookOpen, label: "No lock-in, export anytime" },
];

const CURL_SNIPPET = `curl -X POST /v1/sequences \\
  -H "Authorization: Bearer $KEY" \\
  -d '{ "name": "Q3 outbound",
        "steps": [
          { "subject": "quick question", "waitDays": 0 },
          { "subject": "re: quick question", "waitDays": 3 }
        ] }'`;

/** One condensed capability card (icon, headline, blurb, sub-benefit chips). */
function CapabilityCard({
  pillar,
}: {
  readonly pillar: FeaturePillarData;
}): React.JSX.Element {
  const Icon = OUTCOME_ICON_MAP[pillar.iconName];

  return (
    <div className="reveal glass-card glass-card-hover flex flex-col rounded-2xl p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand-light">
          <Icon size={22} aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-light/80">
          {pillar.eyebrow}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-semibold leading-snug text-white">
        {pillar.title}{" "}
        <span className="text-gradient-brand">{pillar.highlight}</span>
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-white/60">
        {pillar.description}
      </p>

      <ul className="mt-auto flex flex-wrap gap-2 pt-5">
        {pillar.subBenefits.map((benefit) => (
          <li
            key={benefit.title}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70"
          >
            {benefit.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * 🧩 Capabilities bento — the "under the hood" proof. A featured developer/API
 * card (with a live code snippet) plus four condensed capability cards, folding
 * five former full-width sections into one scannable grid. Keeps #developers.
 */
export function CapabilitiesSection(): React.JSX.Element {
  return (
    <section className="bg-surface-deep-alt scroll-mt-24 border-y border-white/5 py-20 md:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow reveal">Under the hood</span>
          <h2 className="reveal mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            The unglamorous parts,{" "}
            <span className="text-gradient-brand">handled for you</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/70">
            Safe sending, real deliverability, clean lists and honest analytics —
            plus an API-first core your agents can drive.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Featured developer / API card */}
          <div
            id="developers"
            className="reveal-scale bg-brand-wash glass-card-hover scroll-mt-24 flex flex-col overflow-hidden rounded-2xl border border-white/10 p-6 md:col-span-2 md:p-8"
          >
            <div className="grid flex-1 items-center gap-7 lg:grid-cols-2">
              <div>
                <span className="section-eyebrow">Built for builders</span>
                <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-[1.75rem]">
                  Plug it into anything —{" "}
                  <span className="text-gradient-brand">
                    or let your agent run it
                  </span>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-white/70">
                  API-first by design: a REST API, typed webhooks, public
                  OpenAPI docs and a 40-tool MCP server.
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {DEV_BULLETS.map((bullet) => {
                    const Icon = bullet.icon;
                    return (
                      <li
                        key={bullet.label}
                        className="flex items-center gap-2.5 text-sm text-white/75"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-light ring-1 ring-white/10">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        {bullet.label}
                      </li>
                    );
                  })}
                </ul>

                <Button
                  href={CTA_LINKS.apiDocs}
                  external
                  variant="glass"
                  size="md"
                  className="mt-7 rounded-full"
                >
                  Read the API docs
                </Button>
              </div>

              {/* Code card */}
              <div className="glass-card overflow-hidden rounded-xl shadow-2xl">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span
                    className="h-3 w-3 rounded-full bg-red-400/70"
                    aria-hidden="true"
                  />
                  <span
                    className="h-3 w-3 rounded-full bg-yellow-400/70"
                    aria-hidden="true"
                  />
                  <span
                    className="h-3 w-3 rounded-full bg-green-400/70"
                    aria-hidden="true"
                  />
                  <span className="ml-3 text-xs font-medium text-white/50">
                    create-sequence.sh
                  </span>
                </div>
                <pre className="overflow-x-auto px-5 py-4 text-[12.5px] leading-relaxed text-white/85">
                  <code>{CURL_SNIPPET}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Condensed capability cards */}
          {CAPABILITY_IDS.map((id) => (
            <CapabilityCard key={id} pillar={getPillar(id)} />
          ))}
        </div>
      </Container>
    </section>
  );
}
