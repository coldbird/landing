/* ─── Sequencer landing (home /) data contracts ─── */
/* Interface Segregation: each interface exposes only what its consumer needs. */

import type { StaticImageData } from "next/image";

/**
 * Icon identifiers stored in config. Resolved to lucide components by
 * OUTCOME_ICON_MAP (icons are UI deps and must not live in data).
 */
export type OutcomeIconName =
  | "rocket"
  | "sparkles"
  | "shield-check"
  | "inbox"
  | "mails"
  | "list-filter"
  | "bar-chart"
  | "target"
  | "check"
  | "split"
  | "calendar"
  | "globe"
  | "bot"
  | "pen-line"
  | "plug"
  | "gauge"
  | "refresh"
  | "shuffle"
  | "trending-up"
  | "activity"
  | "server"
  | "clock"
  | "messages-square"
  | "pause"
  | "filter"
  | "users"
  | "ban"
  | "eye"
  | "link";

export interface SubBenefit {
  readonly iconName: OutcomeIconName;
  readonly title: string;
  readonly description: string;
}

export interface PillarScreenshot {
  readonly src: StaticImageData;
  readonly alt: string;
}

export interface FeaturePillarData {
  readonly id: string;
  readonly eyebrow: string;
  readonly iconName: OutcomeIconName;
  readonly title: string;
  readonly highlight: string;
  readonly description: string;
  /** The human-happy 🎯 outcome we lead with — first-class data. */
  readonly outcome: string;
  readonly subBenefits: readonly SubBenefit[];
  readonly screenshot: PillarScreenshot;
  /** Side the screenshot sits on at lg+ (copy takes the other side). */
  readonly side: "left" | "right";
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface PricingPlan {
  readonly name: string;
  readonly price: string;
  readonly period: string;
  readonly tagline: string;
  readonly trialNote: string;
  readonly features: readonly string[];
  readonly footnotes: readonly string[];
  readonly ctaLabel: string;
  readonly secondaryCtaLabel: string;
}

export interface ProviderLogo {
  readonly name: string;
  readonly src: StaticImageData;
}

export interface DiffRow {
  readonly capability: string;
  readonly coldbirds: string;
  readonly typical: string;
}

export interface HeroContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
  readonly microcopy: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly chips: readonly string[];
  readonly screenshot: PillarScreenshot;
}

export interface ProviderStripContent {
  readonly title: string;
  readonly subtitle: string;
  readonly zeroDns: string;
  readonly providers: readonly ProviderLogo[];
}

export interface TrustPoint {
  readonly iconName: OutcomeIconName;
  readonly title: string;
  readonly description: string;
}

export interface TrustContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
  readonly points: readonly TrustPoint[];
}

export interface HowItWorksStep {
  readonly step: string;
  readonly iconName: OutcomeIconName;
  readonly title: string;
  readonly description: string;
}

export interface FinalCtaContent {
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly microcopy: string;
}
