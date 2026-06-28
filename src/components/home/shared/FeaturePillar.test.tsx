import { render, screen } from "@testing-library/react";
import { FeaturePillar } from "@/components/home/shared/FeaturePillar";
import { getPillar } from "@/config/home-content";

describe("FeaturePillar", () => {
  const pillar = getPillar("sequences");

  it("renders the headline, highlight and description", () => {
    render(<FeaturePillar pillar={pillar} />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent(pillar.title);
    expect(heading).toHaveTextContent(pillar.highlight);
    expect(screen.getByText(pillar.description)).toBeInTheDocument();
  });

  it("renders every sub-benefit", () => {
    render(<FeaturePillar pillar={pillar} />);
    for (const benefit of pillar.subBenefits) {
      expect(screen.getByText(benefit.title)).toBeInTheDocument();
    }
  });

  it("renders the outcome badge and the framed screenshot", () => {
    render(<FeaturePillar pillar={pillar} />);
    expect(screen.getByText(pillar.outcome)).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: pillar.screenshot.alt }),
    ).toBeInTheDocument();
  });
});
