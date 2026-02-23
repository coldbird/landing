import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AlertTriangle, Shield, X } from "lucide-react";

export function IsolationSection(): React.JSX.Element {
  return (
    <Section id="isolation" className="bg-white py-24">
      <Container>
        <SectionHeading
          title="Why Isolation Is"
          highlight="Everything"
          subtitle="Most providers pile 50+ mailboxes on shared IPs. When one triggers a blacklist, they all go down. coldBirds doesn't work that way."
          centered
        />

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-2">
          {/* Bad: Shared Infrastructure */}
          <div className="reveal-left relative overflow-hidden rounded-2xl border-2 border-red-200 bg-red-50/50 p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
                <X size={20} className="text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-red-800">
                Shared IPs (Everyone Else)
              </h3>
            </div>

            {/* Visual: stacked blocks */}
            <div className="space-y-2">
              {[
                "50+ mailboxes on 1 shared IP",
                "One bad sender = ALL mailboxes blacklisted",
                "No visibility into inbox placement",
                "You find out when client calls you",
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-2 text-sm text-red-700"
                >
                  <AlertTriangle
                    size={14}
                    className="mt-0.5 shrink-0 text-red-400"
                  />
                  {line}
                </div>
              ))}
            </div>

            {/* Blast radius visualization */}
            <div className="mt-8 rounded-xl bg-red-100 p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-red-500">
                Blast Radius
              </p>
              <p className="mt-1 text-3xl font-bold text-red-700">
                50+ mailboxes
              </p>
              <p className="text-xs text-red-500">All down. All at once.</p>
            </div>
          </div>

          {/* Good: coldBirds Isolation */}
          <div className="reveal-right relative overflow-hidden rounded-2xl border-2 border-green-200 bg-green-50/50 p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                <Shield size={20} className="text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-green-800">
                coldBirds 1:1:1:3 Isolation
              </h3>
            </div>

            <div className="space-y-2">
              {[
                "1 workspace + 1 domain + 1 IP per 3 mailboxes",
                "If one burns, only 3 mailboxes affected",
                "6-hour health checks catch problems early",
                "Auto-suspend before domain reputation damage",
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-2 text-sm text-green-700"
                >
                  <Shield
                    size={14}
                    className="mt-0.5 shrink-0 text-green-500"
                  />
                  {line}
                </div>
              ))}
            </div>

            {/* Blast radius visualization */}
            <div className="mt-8 rounded-xl bg-green-100 p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-green-500">
                Blast Radius
              </p>
              <p className="mt-1 text-3xl font-bold text-green-700">
                3 mailboxes
              </p>
              <p className="text-xs text-green-500">
                Contained. Everyone else keeps sending.
              </p>
            </div>
          </div>
        </div>

        {/* Confirmation moment (Warren: confirm their suspicions) */}
        <div className="reveal-scale mx-auto mt-10 max-w-3xl rounded-2xl border border-brand/10 bg-brand/5 p-6 text-center">
          <p className="text-sm font-medium text-gray-800">
            You&apos;ve always suspected shared IPs were killing your inbox placement rates.{" "}
            <span className="font-bold text-brand">You were right.</span>
          </p>
          <p className="mt-3 text-sm text-gray-600">
            <span className="font-semibold text-brand">The math:</span>{" "}
            200 mailboxes on shared IPs = <span className="font-bold text-red-600">all 200 at risk</span> from a single bad sender.{" "}
            200 mailboxes on coldBirds = <span className="font-bold text-green-600">max 3 affected</span>, the rest keep sending.
          </p>
        </div>
      </Container>
    </Section>
  );
}
