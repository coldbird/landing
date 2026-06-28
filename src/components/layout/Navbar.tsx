import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { Container } from "@/components/ui/Container";
import { CTA_LINKS, NAV_LINKS, SITE_CONFIG } from "@/config/site";
import { MessageSquareText, User, UserPlus2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import logoColdbirdsLight from "@/assets/logo-light.png";
import logoColdbirdsDark from "@/assets/logo-dark.png";

interface NavbarProps {
  /** "light" preserves the original /infra header; "dark" is the sequencer landing. */
  readonly theme?: "light" | "dark";
}

export function Navbar({ theme = "light" }: NavbarProps): React.JSX.Element {
  const isDark = theme === "dark";

  console.log({theme})

  const headerClass = isDark
    ? "sticky top-0 z-40 border-b border-white/10 bg-[#081325]/80 backdrop-blur-md"
    : "top-0 z-40 border-b border-surface backdrop-blur-md";

  const linkClass = isDark
    ? "text-[20px] font-normal text-white/80 transition-colors hover:text-white"
    : "text-[20px] font-normal text-text-primary transition-colors hover:text-brand";

  return (
    <header className={headerClass}>
      <Container className="max-w-[1500px]">
        <div className="flex h-[94px] items-center justify-between rounded-[10px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label={SITE_CONFIG.name}
          >
            <Image
              src={isDark ? logoColdbirdsLight : logoColdbirdsDark }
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
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}

            {isDark ? (
              <div className="flex items-center gap-4">
                <SalesButton
                  variant="glass"
                  size="lg"
                  className="rounded-full"
                  source="navbar"
                >
                  <MessageSquareText size={22} />
                  Book a demo
                </SalesButton>

                <Link
                  href={CTA_LINKS.sequencerLogin}
                  className="text-base font-medium text-white/80 transition-colors hover:text-white"
                >
                  Log in
                </Link>

                <Button
                  href={CTA_LINKS.startTrial}
                  external
                  variant="glow"
                  size="lg"
                  className="rounded-full"
                >
                  <UserPlus2 size={22} />
                  Start free trial
                </Button>
              </div>
            ) : (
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
            )}
          </nav>

          {/* Mobile Navigation */}
          <MobileNav theme={theme} />
        </div>
      </Container>
    </header>
  );
}
