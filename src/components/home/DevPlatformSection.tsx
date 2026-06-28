import { BookOpen, Code2, KeyRound, Webhook } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OutcomeBadge } from "@/components/home/shared/OutcomeBadge";
import { CTA_LINKS } from "@/config/site";

const DEV_BULLETS = [
  {
    icon: Code2,
    title: "REST API v1",
    description:
      "Public OpenAPI docs at /api/docs — create sequences, contacts and mailboxes programmatically.",
  },
  {
    icon: Webhook,
    title: "Typed webhooks",
    description:
      "Subscribe to events like reply.received and mailbox.health.degraded.",
  },
  {
    icon: KeyRound,
    title: "MCP server",
    description:
      "@coldbirds/mcp-server ships 40 tools so your AI agent can run outreach end-to-end.",
  },
  {
    icon: BookOpen,
    title: "No lock-in",
    description:
      "Export your data anytime — your mailboxes, domains and contacts stay yours.",
  },
] as const;

const CURL_SNIPPET = `curl -X POST https://sequencer.coldbirds.com/v1/sequences \\
  -H "Authorization: Bearer $COLDBIRDS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Q3 outbound",
    "steps": [
      { "subject": "quick question, {{first_name}}", "waitDays": 0 },
      { "subject": "re: quick question",            "waitDays": 3 }
    ]
  }'`;

/** 🧩 Built for builders — REST API, webhooks, OpenAPI, MCP. */
export function DevPlatformSection(): React.JSX.Element {
  return (
    <section id="developers" className="scroll-mt-24 py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy */}
          <div className="reveal">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand-light">
                <Code2 size={22} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold uppercase tracking-widest text-brand-light">
                Built for builders
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Plug it into anything —{" "}
              <span className="text-gradient-brand">or let your agent run it</span>
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              A REST API, typed webhooks, public OpenAPI docs and a 40-tool MCP
              server. coldBirds is API-first, so it fits your stack and your AI
              agents.
            </p>

            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {DEV_BULLETS.map((bullet) => {
                const Icon = bullet.icon;
                return (
                  <li key={bullet.title} className="flex gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-light ring-1 ring-white/10">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {bullet.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/60">
                        {bullet.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <OutcomeBadge outcome="I can plug it into anything — or let my agent run it" />
              <Button
                href={CTA_LINKS.apiDocs}
                external
                variant="glass"
                size="md"
                className="rounded-full"
              >
                Read the API docs
              </Button>
            </div>
          </div>

          {/* Code card */}
          <div className="reveal-right">
            <div className="glass-card overflow-hidden rounded-2xl shadow-2xl">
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
              <pre className="overflow-x-auto px-5 py-5 text-[13px] leading-relaxed text-white/85">
                <code>{CURL_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
