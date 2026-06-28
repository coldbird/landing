import { Check } from "lucide-react";

interface CheckItemProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

/** ✓ row used in the pricing list and other dark feature lists. */
export function CheckItem({
  children,
  className = "",
}: CheckItemProps): React.JSX.Element {
  return (
    <li className={`flex items-start gap-3 ${className}`}>
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
        <Check size={13} strokeWidth={3} aria-hidden="true" />
      </span>
      <span>{children}</span>
    </li>
  );
}
