import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CTA_LINKS } from "@/config/site";
import { MessageSquare } from "lucide-react";

export function FinalCtaSection(): React.JSX.Element {
  return (
    <section className="relative overflow-hidden bg-[#3E7FA6] py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Fix Your <br />
              <span className="text-white">Email Deliverability?</span>
            </h2>

            <p className="mt-6 max-w-lg text-white/80">
              Join as a founding member and get unbeatable early-adopter
              pricing. Your feedback shapes our future.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                href={CTA_LINKS.chatWithSales}
                size="lg"
                className="!bg-white text-brand hover:bg-white/90"
              >
                <MessageSquare size={18} />
                Chat with sales
              </Button>

              <Button
                href={CTA_LINKS.startNow}
                variant="outline"
                size="lg"
                className="border-white !text-white"
              >
                Start Now
              </Button>
            </div>
          </div>

          {/* RIGHT ILLUSTRATION */}
          <div className="relative flex justify-center lg:justify-end">
            <img
              src="/assets/emailgroup.svg"
              alt="Email deliverability illustration"
              width={420}
              height={420}
              className="h-auto w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
