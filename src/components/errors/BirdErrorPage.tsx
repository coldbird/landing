"use client";

import { useRouter } from "next/navigation";
import { Home, RefreshCw } from "lucide-react";
import type { ErrorPageContent } from "@/config/errors";
import { getErrorContent } from "@/config/errors";
import { BirdScene } from "@/components/errors/BirdScene";
import { ErrorTracker } from "@/components/errors/ErrorTracker";

interface BirdErrorPageProps {
  /** HTTP status code */
  readonly statusCode: number;
  /** Optional override for the error content */
  readonly content?: Partial<ErrorPageContent>;
  /** Optional error message for PostHog tracking */
  readonly errorMessage?: string;
  /** Custom reset function (used by error.tsx boundary) */
  readonly onReset?: () => void;
}

export function BirdErrorPage({
  statusCode,
  content: contentOverride,
  errorMessage,
  onReset,
}: BirdErrorPageProps): React.JSX.Element {
  const router = useRouter();
  const baseContent = getErrorContent(statusCode);
  const content = { ...baseContent, ...contentOverride };

  const handleRefresh = (): void => {
    if (onReset) {
      onReset();
    } else {
      router.refresh();
    }
  };

  const handleGoHome = (): void => {
    router.push("/");
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-sky-100 via-sky-50 to-white px-4 py-12">
      {/* Sky background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Sun */}
        <div className="absolute top-8 right-8 sm:top-12 sm:right-16 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-amber-300/40 blur-xl" />
        <div className="absolute top-10 right-10 sm:top-16 sm:right-20 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-amber-200/60" />
        {/* Extra floating clouds */}
        <div className="absolute top-[15%] left-[5%] w-32 h-8 bg-white/50 rounded-full blur-sm animate-cloud-drift" />
        <div className="absolute top-[25%] right-[15%] w-24 h-6 bg-white/40 rounded-full blur-sm animate-cloud-drift-slow" />
        <div className="absolute top-[10%] left-[60%] w-20 h-5 bg-white/30 rounded-full blur-sm animate-cloud-drift-reverse" />
      </div>

      {/* PostHog tracking */}
      <ErrorTracker statusCode={statusCode} errorMessage={errorMessage} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto text-center">
        {/* Error code — big, bold, playful */}
        <div className="relative mb-2">
          <span className="text-[120px] sm:text-[160px] lg:text-[200px] font-bold leading-none text-brand/10 select-none animate-error-code-pulse">
            {content.code || "???"}
          </span>
          <span className="absolute inset-0 flex items-center justify-center text-[60px] sm:text-[80px] lg:text-[100px] font-bold text-brand animate-error-code-wobble">
            {content.code || "???"}
          </span>
        </div>

        {/* Bird scene */}
        <BirdScene mood={content.birdMood} birdCount={statusCode === 404 ? 6 : 4} />

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary mt-6 mb-3">
          {content.title}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-text-secondary max-w-md mx-auto mb-4 leading-relaxed">
          {content.subtitle}
        </p>

        {/* Bird quote */}
        <p className="text-sm text-text-muted italic mb-8 max-w-sm mx-auto">
          {content.birdQuote}
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand text-white font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-brand-dark hover:scale-[1.03] active:scale-[0.98] shadow-md hover:shadow-lg cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>

          <button
            type="button"
            onClick={handleGoHome}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-brand text-brand font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-brand hover:text-white hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Back to Nest
          </button>
        </div>

        {/* Lighthearted footer */}
        <p className="mt-10 text-xs text-text-muted/60">
          Even the best birds get lost sometimes. &copy; coldBirds {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
