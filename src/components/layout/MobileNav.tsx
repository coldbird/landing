"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { NAV_LINKS, CTA_LINKS } from "@/config/site";

interface MobileNavProps {
  readonly theme?: "light" | "dark";
}

export function MobileNav({ theme = "light" }: MobileNavProps): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const isDark = theme === "dark";

  return (
    <>
      {/* Hamburger toggle */}
      <button
        type="button"
        className={`inline-flex items-center justify-center rounded-md p-2 lg:hidden ${
          isDark ? "text-white" : "text-text-primary"
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile dropdown */}
      {isOpen && (
        <div
          className={`absolute inset-x-0 top-full z-50 border-t shadow-lg lg:hidden ${
            isDark
              ? "border-white/10 bg-[#081325]"
              : "border-surface-alt bg-white"
          }`}
        >
          <nav className="flex flex-col gap-4 px-4 py-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium ${
                  isDark
                    ? "text-white/80 hover:text-white"
                    : "text-text-primary hover:text-brand"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {isDark ? (
              <div className="flex flex-col gap-3 pt-2">
                <SalesButton variant="glass" size="sm" source="mobile-nav">
                  Book a demo
                </SalesButton>
                <Button
                  href={CTA_LINKS.startTrial}
                  external
                  variant="glow"
                  size="sm"
                >
                  Start free trial
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 pt-2">
                <SalesButton variant="sales" size="sm" source="mobile-nav">
                  Book Your 1-1 Strategy Call
                </SalesButton>
                <Button href={CTA_LINKS.login} variant="primary" size="sm">
                  Login
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </>
  );
}
