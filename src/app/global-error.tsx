"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Home, RefreshCw, AlertTriangle } from "lucide-react";

interface GlobalErrorProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

/**
 * Global error boundary — catches errors in the root layout itself.
 * This component must render its own <html> and <body> tags since
 * the layout may have failed.
 *
 * We inline everything here (no shared imports) to keep this
 * self-contained and resilient.
 */
export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps): React.JSX.Element {
  const router = useRouter();

  // Track the catastrophic error in PostHog (best-effort, posthog may not be loaded)
  useEffect(() => {
    try {
      // Dynamic import to avoid breaking if PostHog fails
      import("posthog-js").then((posthog) => {
        posthog.default?.capture?.("error_page_viewed", {
          error_code: "global_error",
          error_message: error.message,
          error_digest: error.digest,
          error_path: typeof window !== "undefined" ? window.location.pathname : "/",
          $current_url: typeof window !== "undefined" ? window.location.href : "",
        });
      });
    } catch {
      // Silently ignore — we're already in an error state
    }
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "'Poppins', system-ui, sans-serif",
          background: "linear-gradient(to bottom, #e0f2fe, #f0f9ff, #ffffff)",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "2rem",
            maxWidth: "500px",
          }}
        >
          {/* Warning icon */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "1rem",
            }}
          >
            <AlertTriangle
              size={80}
              color="#f59e0b"
              style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))" }}
            />
          </div>

          {/* Playful bird ASCII art */}
          <pre
            style={{
              fontSize: "14px",
              lineHeight: 1.3,
              color: "#307cae",
              marginBottom: "1.5rem",
              fontFamily: "monospace",
            }}
          >
            {`
    \\  ___  /
     \\/   \\/
      (o x o)    < The WHOLE nest
      / \\_/ \\      collapsed!
     /       \\
    ~~~~~~~~~~~
            `}
          </pre>

          <h1
            style={{
              fontSize: "2rem",
              fontWeight: 700,
              color: "#1a1a2e",
              margin: "0 0 0.75rem",
            }}
          >
            The Whole Nest Collapsed!
          </h1>

          <p
            style={{
              fontSize: "1rem",
              color: "#6b7280",
              margin: "0 0 0.5rem",
              lineHeight: 1.6,
            }}
          >
            A catastrophic bird-astrophe just happened. Our entire flock is in
            emergency mode. We&apos;re rebuilding the nest as fast as we can.
          </p>

          <p
            style={{
              fontSize: "0.875rem",
              color: "#9ca3af",
              fontStyle: "italic",
              margin: "0 0 2rem",
            }}
          >
            &ldquo;This is NOT a drill! Evacuate all eggs!&rdquo; — Emergency Bird
          </p>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.75rem 1.5rem",
                borderRadius: "9999px",
                background: "#307cae",
                color: "white",
                fontWeight: 600,
                fontSize: "0.875rem",
                border: "none",
                cursor: "pointer",
                transition: "background 0.2s",
                fontFamily: "'Poppins', system-ui, sans-serif",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#184a6b")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background = "#307cae")
              }
            >
              <RefreshCw size={16} />
              Try Again
            </button>

            <button
              type="button"
              onClick={() => router.push("/")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.75rem 1.5rem",
                borderRadius: "9999px",
                background: "transparent",
                color: "#307cae",
                fontWeight: 600,
                fontSize: "0.875rem",
                border: "2px solid #307cae",
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "'Poppins', system-ui, sans-serif",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "#307cae";
                e.currentTarget.style.color = "white";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#307cae";
              }}
            >
              <Home size={16} />
              Back to Nest
            </button>
          </div>

          <p
            style={{
              marginTop: "2.5rem",
              fontSize: "0.75rem",
              color: "#9ca3af60",
            }}
          >
            Even the best nests need emergency repairs sometimes. &copy; coldBirds{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </body>
    </html>
  );
}
