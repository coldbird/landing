import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/Button";

describe("Button", () => {
  it("renders an external link with safe rel attributes", () => {
    render(
      <Button href="https://example.test" external variant="glow">
        Start free trial
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Start free trial" });
    expect(link).toHaveAttribute("href", "https://example.test");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders an internal link without a target", () => {
    render(<Button href="/pricing">Pricing</Button>);
    const link = screen.getByRole("link", { name: "Pricing" });
    expect(link).toHaveAttribute("href", "/pricing");
    expect(link).not.toHaveAttribute("target");
  });

  it("renders a plain button when no href is given", () => {
    render(<Button variant="glass">Book a demo</Button>);
    expect(
      screen.getByRole("button", { name: "Book a demo" }),
    ).toHaveAttribute("type", "button");
  });
});
