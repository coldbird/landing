interface OutcomeBadgeProps {
  /** The human-happy 🎯 outcome line carried as data on each section. */
  readonly outcome: string;
  readonly className?: string;
}

/** The "🎯 what you achieve" pill shown on every pillar and the final CTA. */
export function OutcomeBadge({
  outcome,
  className = "",
}: OutcomeBadgeProps): React.JSX.Element {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-brand-light/30 bg-brand-light/10 px-4 py-1.5 text-sm font-medium text-brand-light ${className}`}
    >
      <span aria-hidden="true">🎯</span>
      <span>{outcome}</span>
    </span>
  );
}
