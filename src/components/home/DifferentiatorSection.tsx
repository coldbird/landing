import { Check, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DIFF_ROWS } from "@/config/home-content";

/** 🏆 Why coldBirds sequence — differentiator vs. a typical sequencer. */
export function DifferentiatorSection(): React.JSX.Element {
  return (
    <section className="py-16 md:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="reveal text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Why coldBirds <span className="text-gradient-brand">sequence</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-xl text-lg text-white/70">
            Same job as a typical sequencer — built on deliverability-grade
            infrastructure, not shared pools.
          </p>
        </div>

        <div className="reveal mx-auto mt-12 max-w-4xl overflow-x-auto">
          <div className="min-w-[640px] overflow-hidden rounded-2xl border border-white/10">
            {/* Header row */}
            <div className="grid grid-cols-[1.2fr_1.4fr_1.4fr] bg-white/5 text-sm font-semibold">
              <div className="px-5 py-4 text-white">Capability</div>
              <div className="px-5 py-4 text-brand-light">
                coldBirds sequence
              </div>
              <div className="px-5 py-4 text-white/50">Typical sequencer</div>
            </div>

            {DIFF_ROWS.map((row, index) => (
              <div
                key={row.capability}
                className={`grid grid-cols-[1.2fr_1.4fr_1.4fr] border-t border-white/10 text-sm ${
                  index % 2 === 1 ? "bg-white/[0.02]" : ""
                }`}
              >
                <div className="px-5 py-4 font-medium text-white/80">
                  {row.capability}
                </div>
                <div className="flex items-start gap-2 px-5 py-4 text-white/80">
                  <Check
                    size={16}
                    className="mt-0.5 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  {row.coldbirds}
                </div>
                <div className="flex items-start gap-2 px-5 py-4 text-white/50">
                  <Minus
                    size={16}
                    className="mt-0.5 shrink-0 text-white/30"
                    aria-hidden="true"
                  />
                  {row.typical}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
