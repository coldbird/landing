import { render, screen } from "@testing-library/react";
import { OutcomeBadge } from "@/components/home/shared/OutcomeBadge";

describe("OutcomeBadge", () => {
  it("renders the outcome text", () => {
    render(<OutcomeBadge outcome="I shipped my first campaign" />);
    expect(
      screen.getByText("I shipped my first campaign"),
    ).toBeInTheDocument();
  });

  it("merges an extra className onto the badge", () => {
    render(<OutcomeBadge outcome="Done" className="mt-8" />);
    expect(screen.getByText("Done").parentElement).toHaveClass("mt-8");
  });
});
