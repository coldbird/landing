import { Container } from "@/components/ui/Container";
import { CONTACT_ITEMS, FOOTER_LINK_GROUPS, SITE_CONFIG } from "@/config/site";
import Image from "next/image";
import Link from "next/link";
import cloudImg from "@/assets/cloud.png";
import logoColdbirds from "@/assets/logo-coldbirds.svg";

export function Footer(): React.JSX.Element {
  return (
    <footer className="relative overflow-hidden bg-[#f8fafc] text-text-primary">
      {/* Background Clouds */}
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

      <Container className="relative z-10 py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link href="/" aria-label={SITE_CONFIG.name}>
              <Image
                src={logoColdbirds}
                alt={`${SITE_CONFIG.name} logo`}
                width={140}
                height={40}
                className="bg-transparent"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wide text-text-primary">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINK_GROUPS[1].links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary transition hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wide text-text-primary">
              Resources
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINK_GROUPS[0].links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary transition hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wide text-text-primary">
              Contact Us
            </h3>
            <ul className="space-y-3">
              {CONTACT_ITEMS.map((item) => (
                <li key={item.value}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-text-secondary transition hover:text-brand"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-sm text-text-secondary">
                      {item.value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Cloud Layer (Continuous Effect) */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-10 z-0 h-full">
        <Image
          src={cloudImg}
          alt=""
          fill
          className="object-cover object-bottom opacity-40"
          placeholder="blur"
        />
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-surface bg-transparent">
        <Container className="py-4">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <p className="text-xs text-black">
              © 2026 <span className="text-brand">Elitale Software</span>. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy"
                className="text-xs text-gray-400 transition hover:text-brand"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-xs text-gray-400 transition hover:text-brand"
              >
                Terms
              </Link>
              <a
                href="/llms.txt"
                className="text-xs text-gray-400 transition hover:text-brand"
                target="_blank"
                rel="noopener noreferrer"
              >
                llms.txt
              </a>
              <a
                href="/sitemap.xml"
                className="text-xs text-gray-400 transition hover:text-brand"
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
