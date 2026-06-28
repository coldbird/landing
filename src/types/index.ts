/* ─── Shared TypeScript interfaces ─── */
/* Interface Segregation: each interface is minimal and focused */

// ── Navigation ──
export interface NavLink {
  readonly label: string;
  readonly href: string;
}

// ── Buttons ──
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "sales"
  | "glow"
  | "glass";
export type ButtonSize = "sm" | "md" | "lg" | "nav";

interface ButtonBase {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly className?: string;
  readonly children: React.ReactNode;
}

export interface ButtonAsLink extends ButtonBase {
  readonly href: string;
  readonly external?: boolean;
}

export interface ButtonAsButton extends ButtonBase {
  readonly href?: never;
  readonly type?: "button" | "submit";
}

export type ButtonProps = ButtonAsLink | ButtonAsButton;

// ── Sections ──
export interface SectionProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly id?: string;
  readonly background?: "white" | "light" | "dark";
}

export interface SectionHeadingProps {
  readonly title: string;
  readonly highlight?: string;
  readonly subtitle?: string;
  readonly centered?: boolean;
  readonly className?: string;
  readonly light?: boolean;
}

// ── Content Data ──
export interface StatItemData {
  readonly value: string;
  readonly label: string;
  readonly description: string;
}

export interface PainPointData {
  readonly title: string;
  readonly description: string;
  readonly costImpact?: string;
}

export interface FeatureData {
  readonly title: string;
  readonly description: string;
  readonly iconName: FeatureIconName;
}

export type FeatureIconName = "mail" | "trending-up" | "shield" | "zap";

export interface ProviderData {
  readonly name: string;
  readonly color: string;
  readonly initial: string;
}

export interface OfferBullet {
  readonly text: string;
}

export interface FooterLinkGroup {
  readonly title: string;
  readonly links: readonly NavLink[];
}

export interface ContactItem {
  readonly label: string;
  readonly value: string;
  readonly href?: string;
}

// ── Site Config ──
export interface SiteConfig {
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly url: string;
}
