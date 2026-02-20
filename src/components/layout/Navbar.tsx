import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CTA_LINKS, NAV_LINKS, SITE_CONFIG } from "@/config/site";
import { Globe, MessageSquareText, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Navbar(): React.JSX.Element {
  return (
    <header className="sticky top-0 z-40 border-b border-surface bg-white/95 backdrop-blur-md">
      <Container className="max-w-[1500px] pt-10">
        <div className="flex h-[94px] items-center justify-between rounded-[10px] bg-white px-6 shadow-[-1px_0px_17.2px_0px_rgba(0,0,0,0.11)] dark:shadow-[-1px_0px_17.2px_0px_rgba(0,0,0,0.45)]">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label={SITE_CONFIG.name}
          >
            <Image
              src="/assets/logo-coldbirds.svg"
              alt={`${SITE_CONFIG.name} logo`}
              width={200}
              height={40}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[20px] font-normal text-text-primary transition-colors hover:text-brand"
              >
                {link.label}
              </Link>
            ))}

            <div className="flex items-center gap-4">
              <Button
                href={CTA_LINKS.chatWithSales}
                variant="sales"
                size="lg"
                className="rounded-[86px] shadow-none"
              >
                <MessageSquareText size={24} />
                Chat with sales
              </Button>

              <Button
                href={CTA_LINKS.login}
                variant="primary"
                size="lg"
                className="rounded-[86px] shadow-none"
              >
                <User size={24} />
                Login
              </Button>

              <Button
                type="button"
                variant="ghost"
                className="h-14 w-14 rounded-full border border-brand/60 bg-white !p-0 text-brand shadow-none "
                aria-label="Select language"
              >
                <Globe className="w-full" size={28} />
              </Button>
            </div>
          </nav>

          {/* Mobile Navigation */}
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
