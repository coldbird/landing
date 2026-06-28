import Image from "next/image";
import type { StaticImageData } from "next/image";

interface ScreenshotFrameProps {
  readonly src: StaticImageData;
  readonly alt: string;
  readonly priority?: boolean;
  readonly className?: string;
}

/** Glass/glow frame wrapping every product screenshot (hero + pillars). */
export function ScreenshotFrame({
  src,
  alt,
  priority = false,
  className = "",
}: ScreenshotFrameProps): React.JSX.Element {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[28px] bg-brand/20 blur-3xl"
      />
      <div className="glass-card overflow-hidden rounded-2xl p-2 shadow-2xl">
        <Image
          src={src}
          alt={alt}
          className="h-auto w-full rounded-xl"
          sizes="(max-width: 1024px) 100vw, 50vw"
          placeholder="blur"
          priority={priority}
        />
      </div>
    </div>
  );
}
