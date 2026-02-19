import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG, FOOTER_LINK_GROUPS, CONTACT_ITEMS, COPYRIGHT_TEXT } from "@/config/site";

export function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-surface bg-white">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" aria-label={SITE_CONFIG.name}>
              <Image
                src="/assets/logo-coldbirds.svg"
                alt={`${SITE_CONFIG.name} logo`}
                width={120}
                height={32}
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Link groups */}
          {FOOTER_LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-sm font-semibold tracking-wide text-text-primary uppercase">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-text-primary uppercase">
              Contact Us
            </h3>
            <ul className="space-y-3">
              {CONTACT_ITEMS.map((item) => (
                <li key={item.value}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-text-secondary transition-colors hover:text-brand"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-sm text-text-secondary">{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Copyright bar */}
      <div className="border-t border-surface">
        <Container className="py-4">
          <p className="text-center text-xs text-text-muted">{COPYRIGHT_TEXT}</p>
        </Container>
      </div>
    </footer>
  );
}
