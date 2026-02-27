"use client";

import { BirdErrorPage } from "@/components/errors";

interface ErrorPageProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

export default function ErrorPage({
  error,
  reset,
}: ErrorPageProps): React.JSX.Element {
  // Try to extract a meaningful status code from the error
  const statusCode = extractStatusCode(error);

  return (
    <BirdErrorPage
      statusCode={statusCode}
      errorMessage={error.message}
      onReset={reset}
    />
  );
}

/** Attempt to extract an HTTP-like status code from the error */
function extractStatusCode(error: Error & { digest?: string }): number {
  const message = error.message.toLowerCase();

  if (message.includes("422") || message.includes("unprocessable")) return 422;
  if (message.includes("403") || message.includes("forbidden")) return 403;
  if (message.includes("502") || message.includes("bad gateway")) return 502;
  if (message.includes("503") || message.includes("service unavailable")) return 503;

  return 500;
}
