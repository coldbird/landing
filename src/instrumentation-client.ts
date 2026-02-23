// Client-side instrumentation — runs once when client bundle initialises.
// https://nextjs.org/docs/app/building-your-application/optimizing/instrumentation

import posthog from "posthog-js";

export function onRequestError(
  error: { digest: string } & Error,
  request: {
    path: string;
    method: string;
    headers: Record<string, string>;
  },
  context: {
    routerKind: "Pages Router" | "App Router";
    routePath: string;
    routeType: "page" | "route" | "middleware";
    revalidateReason: "on-demand" | "stale" | undefined;
    renderSource:
      | "react-server-components"
      | "react-server-components-payload"
      | "server-rendering";
  },
): void | Promise<void> {
  // Report to PostHog as an exception event
  posthog.capture("$exception", {
    message: error.message,
    digest: error.digest,
    path: request.path,
    method: request.method,
    routerKind: context.routerKind,
    routePath: context.routePath,
    routeType: context.routeType,
  });

  console.error("[instrumentation-client]", error.message, {
    path: request.path,
    route: context.routePath,
  });
}
