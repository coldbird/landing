import { render, screen } from "@testing-library/react";
import posthog from "posthog-js";
import { PostHogProvider } from "./PostHogProvider";

jest.mock("posthog-js", () => ({
  __esModule: true,
  default: { init: jest.fn(), capture: jest.fn() },
}));
jest.mock("posthog-js/react", () => ({
  PostHogProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe("PostHogProvider", () => {
  beforeEach(() => jest.clearAllMocks());

  it("lets PostHog capture the first pageview and route changes after init", () => {
    render(
      <PostHogProvider>
        <p>page</p>
      </PostHogProvider>,
    );

    expect(screen.getByText("page")).toBeInTheDocument();
    expect(posthog.init).toHaveBeenCalledTimes(1);
    expect(posthog.init).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ capture_pageview: "history_change" }),
    );
  });

  it("does not fire a manual pageview before init", () => {
    render(
      <PostHogProvider>
        <p>page</p>
      </PostHogProvider>,
    );

    expect(posthog.capture).not.toHaveBeenCalledWith("$pageview", expect.anything());
  });
});
