import { render, screen } from "@testing-library/react";
import { DifferentiatorSection } from "@/components/home/DifferentiatorSection";
import { DIFF_ROWS } from "@/config/home-content";

describe("DifferentiatorSection", () => {
  it("renders the comparison table headers", () => {
    render(<DifferentiatorSection />);
    expect(screen.getByText("Capability")).toBeInTheDocument();
    expect(screen.getByText("coldBirds sequence")).toBeInTheDocument();
    expect(screen.getByText("Typical sequencer")).toBeInTheDocument();
  });

  it("renders a row for every capability", () => {
    render(<DifferentiatorSection />);
    for (const row of DIFF_ROWS) {
      expect(screen.getByText(row.capability)).toBeInTheDocument();
    }
  });

  it("surfaces native MCP support as a standalone differentiator", () => {
    render(<DifferentiatorSection />);
    expect(screen.getByText("AI agents & automation")).toBeInTheDocument();
    expect(
      screen.getByText(/Native MCP server \(40 tools\)/),
    ).toBeInTheDocument();
    expect(
      screen.getByText("No MCP server, no agent API"),
    ).toBeInTheDocument();
  });
});
