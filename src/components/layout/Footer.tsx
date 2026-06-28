import { Container } from "@/components/ui/Container";
import { CONTACT_ITEMS, FOOTER_LINK_GROUPS, SITE_CONFIG } from "@/config/site";
import Image from "next/image";
import Link from "next/link";
import cloudImg from "@/assets/cloud.png";
import logoColdbirdsLight from "@/assets/logo-light.png";
import logoColdbirdsDark from "@/assets/logo-dark.png";

interface FooterProps {
  /** "light" preserves the original /infra footer; "dark" is the sequencer landing. */
  readonly theme?: "light" | "dark";
}

export function Footer({ theme = "light" }: FooterProps): React.JSX.Element {
  const isDark = theme === "dark";

  const footerClass = isDark
    ? "relative overflow-hidden bg-[#081325] text-white"
    : "relative overflow-hidden bg-[#f8fafc] text-text-primary";
  const headingClass = isDark
    ? "mb-5 text-sm font-semibold uppercase tracking-wide text-white"
    : "mb-5 text-sm font-semibold uppercase tracking-wide text-text-primary";
  const linkClass = isDark
    ? "text-sm text-white/60 transition hover:text-white"
    : "text-sm text-text-secondary transition hover:text-brand";
  const mutedClass = isDark ? "text-white/60" : "text-text-secondary";
  const bottomBarClass = isDark
    ? "border-t border-white/10 bg-transparent"
    : "border-t border-surface bg-transparent";
  const bottomLinkClass = isDark
    ? "text-xs text-white/40 transition hover:text-white"
    : "text-xs text-gray-400 transition hover:text-brand";

  return (
    <footer className={footerClass}>
      {/* Background Clouds (light theme only) */}
      {!isDark && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={cloudImg}
            alt=""
            fill
            className="object-cover object-bottom opacity-40"
            placeholder="blur"
            priority
          />
        </div>
      )}

      <Container className="relative z-10 py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link href="/" aria-label={SITE_CONFIG.name}>
              <Image
                src={isDark ? logoColdbirdsLight : logoColdbirdsDark }
                alt={`${SITE_CONFIG.name} logo`}
                width={140}
                height={40}
              />
            </Link>
            <p className={`max-w-xs text-sm leading-relaxed ${mutedClass}`}>
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="space-y-3">
              {FOOTER_LINK_GROUPS[1].links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className={headingClass}>Resources</h3>
            <ul className="space-y-3">
              {FOOTER_LINK_GROUPS[0].links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className={headingClass}>Contact Us</h3>
            <ul className="space-y-3">
              {CONTACT_ITEMS.map((item) => (
                <li key={item.value}>
                  {item.href ? (
                    <a href={item.href} className={linkClass}>
                      {item.value}
                    </a>
                  ) : (
                    <span className={`text-sm ${mutedClass}`}>{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Cloud Layer (light theme only) */}
      {!isDark && (
        <div className="pointer-events-none absolute inset-x-0 -bottom-10 z-0 h-full">
          <Image
            src={cloudImg}
            alt=""
            fill
            className="object-cover object-bottom opacity-40"
            placeholder="blur"
          />
        </div>
      )}

      {/* Copyright Bar */}
      <div className={bottomBarClass}>
        <Container className="py-4">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <p className={`text-xs ${isDark ? "text-white/60" : "text-black"}`}>
              © 2026 <span className="text-brand">Elitale Software</span>. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className={bottomLinkClass}>
                Privacy
              </Link>
              <Link href="/terms" className={bottomLinkClass}>
                Terms
              </Link>
              <a
                href="/llms.txt"
                className={bottomLinkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                llms.txt
              </a>
              <a
                href="/sitemap.xml"
                className={bottomLinkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                Sitemap
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
