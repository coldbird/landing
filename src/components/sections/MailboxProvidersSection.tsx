import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function MailboxProvidersSection(): React.JSX.Element {
  return (
    <Section id="providers" className="bg-[#f3f3f3] py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT SIDE */}
          <div>
            <h2 className="text-4xl font-semibold leading-tight text-black lg:text-5xl">
              Choose your Mailbox <br />
              Provider
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-600">
              With our integrations and open API, you can migrate data across
              multiple platforms. This empowers you to continue using the tools
              you already love. This empowers you to continue using the tools
              you already love.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="#"
                className="text-sm font-medium text-brand hover:underline"
              >
                Explore Mailbox Provider
              </a>

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white transition hover:scale-105">
                <ArrowRight size={16} />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex justify-center lg:justify-end">
            <div className="grid grid-cols-3 gap-8">
              {/* Row 1 */}
              <ProviderLogo src="/providers/google.png" alt="Google" />
              <ProviderLogo src="/providers/outlook.png" alt="Outlook" />
              <ProviderLogo src="/providers/azure.png" alt="Azure" />

              {/* Row 2 */}
              <ProviderLogo src="/providers/zoho.png" alt="Zoho" />
              <ProviderLogo src="/providers/yahoo.png" alt="Yahoo" />
              <ProviderLogo src="/providers/m365.png" alt="M365" />

              {/* Row 3 */}
              <ProviderLogo src="/providers/icloud.png" alt="iCloud" />
              <ProviderLogo src="/providers/mail.png" alt="Mail" />

              <ProviderLogo src="/providers/proton.png" alt="Google" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* Logo Component */

function ProviderLogo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex h-20 w-20 items-center justify-center transition-transform duration-300 hover:scale-110">
      <Image
        src={src}
        alt={alt}
        width={64}
        height={64}
        className="object-contain"
      />
    </div>
  );
}
