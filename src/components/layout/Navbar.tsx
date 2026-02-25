import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { Container } from "@/components/ui/Container";
import { CTA_LINKS, NAV_LINKS, SITE_CONFIG } from "@/config/site";
import { Globe, MessageSquareText, User, UserPlus2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";import logoColdbirds from "@/assets/logo-coldbirds.svg";
export function Navbar(): React.JSX.Element {
  return (
    <header className="top-0 z-40 border-b border-surface backdrop-blur-md">
      <Container className="max-w-[1500px]">
        <div className="flex h-[94px] items-center justify-between rounded-[10px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label={SITE_CONFIG.name}
          >
            <Image
              src={logoColdbirds}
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
              <SalesButton
                variant="sales"
                size="lg"
                className="rounded-[86px] shadow-none"
                source="navbar"
              >
                <MessageSquareText size={24} />
                Book Your 1-1 Strategy Call
              </SalesButton>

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
                href={CTA_LINKS.startNow}
                variant="primary"
                size="lg"
                className="rounded-[86px] shadow-none"
              >
                <UserPlus2 size={24} />
                Register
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
