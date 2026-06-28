import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PROVIDER_STRIP_CONTENT } from "@/config/home-content";

/** 🤝 Provider / trust strip — connect mailboxes you already own. */
export function ProviderStrip(): React.JSX.Element {
  const { title, subtitle, zeroDns, providers } = PROVIDER_STRIP_CONTENT;

  return (
    <section
      id="providers"
      className="bg-surface-deep scroll-mt-24 border-y border-white/5 py-14 md:py-16"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal text-sm font-semibold uppercase tracking-widest text-white/50">
            {title}
          </h2>
          <p className="reveal mx-auto mt-4 max-w-2xl text-base text-white/70">
            {subtitle}
          </p>
        </div>

        <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {providers.map((provider) => (
            <div
              key={provider.name}
              className="flex items-center gap-3 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
            >
              <Image
                src={provider.src}
                alt={`${provider.name} logo`}
                className="h-9 w-auto object-contain"
              />
              <span className="text-base font-medium text-white/80">
                {provider.name}
              </span>
            </div>
          ))}

          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80">
            Any SMTP
          </span>
        </div>

        <p className="reveal mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-center text-sm text-white/60">
          <ShieldCheck
            size={16}
            className="shrink-0 text-brand-accent"
            aria-hidden="true"
          />
          {zeroDns}
        </p>
      </Container>
    </section>
  );
}
