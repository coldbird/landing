import Image from "next/image";
import Link from "next/link";
import { MessageSquare, LogIn } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "@/components/layout/MobileNav";
import { NAV_LINKS, CTA_LINKS, SITE_CONFIG } from "@/config/site";

export function Navbar(): React.JSX.Element {
  return (
    <header className="sticky top-0 z-40 border-b border-surface bg-white/95 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between md:h-20">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={SITE_CONFIG.name}>
          <Image
            src="/assets/logo-coldbirds.svg"
            alt={`${SITE_CONFIG.name} logo`}
            width={140}
            height={36}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-primary transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}

          <Button href={CTA_LINKS.chatWithSales} size="sm">
            <MessageSquare size={16} />
            Chat with sales
          </Button>

          <Button href={CTA_LINKS.login} variant="secondary" size="sm">
            <LogIn size={16} />
            Login
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <MobileNav />
      </Container>
    </header>
  );
}
