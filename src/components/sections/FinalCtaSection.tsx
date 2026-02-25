import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { Container } from "@/components/ui/Container";
import { CTA_LINKS } from "@/config/site";
import { FINAL_CTA_CONTENT } from "@/config/content";
import { Clock, MessageSquare, TrendingUp, Users } from "lucide-react";
import Image from "next/image";
import emailgroupImg from "@/assets/emailgroup.svg";

export function FinalCtaSection(): React.JSX.Element {
  return (
    <section className="relative overflow-hidden bg-[#3E7FA6] py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="reveal-left text-center lg:text-left">
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {FINAL_CTA_CONTENT.title} <br />
              <span className="text-white/90">{FINAL_CTA_CONTENT.titleHighlight}</span>
            </h2>

            <p className="mt-6 max-w-lg text-white/80">
              {FINAL_CTA_CONTENT.description}
            </p>

            {/* Aspiration / Compounding line */}
            <div className="mt-5 flex items-start gap-3 rounded-xl bg-white/10 px-5 py-4">
              <TrendingUp size={18} className="mt-0.5 shrink-0 text-green-300" />
              <p className="text-sm font-medium leading-relaxed text-white/90">
                {FINAL_CTA_CONTENT.aspirationLine}
              </p>
            </div>

            {/* Reverse psychology qualifier */}
            <p className="mt-4 text-xs italic text-white/50">
              {FINAL_CTA_CONTENT.reverseQualifier}
            </p>

            {/* Social Proof */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
              <Users size={16} className="text-white/80" />
              <span className="text-sm font-medium text-white/90">
                {FINAL_CTA_CONTENT.socialProof}
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                href={CTA_LINKS.claimFree}
                size="lg"
                className="!bg-white text-brand hover:bg-white/90"
              >
                Start Free Trial — 20 Mailboxes
              </Button>

              <SalesButton
                variant="outline"
                size="lg"
                className="border-white !text-white"
                source="final-cta"
              >
                <MessageSquare size={18} />
                Book Your 1-1 Strategy Call
              </SalesButton>
            </div>

            {/* Risk reversal micro-copy */}
            <p className="mt-4 text-xs text-white/60">
              No credit card required. Your domains stay yours. Cancel anytime.
            </p>

            {/* Urgency */}
            <div className="mt-3 flex items-center gap-2 sm:justify-center lg:justify-start">
              <Clock size={14} className="text-amber-300" />
              <p className="text-xs font-medium text-amber-200">
                {FINAL_CTA_CONTENT.urgency}
              </p>
            </div>
          </div>

          {/* RIGHT ILLUSTRATION */}
          <div className="reveal-right relative flex justify-center lg:justify-end">
            <Image
              src={emailgroupImg}
              alt="Email deliverability illustration"
              width={420}
              height={420}
              className="animate-float h-auto w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
