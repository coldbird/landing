import { render, screen } from "@testing-library/react";
import { SenderReputationFaq } from "./SenderReputationFaq";
import { SENDER_REPUTATION_FAQ } from "@/config/sender-reputation-faq";

describe("SenderReputationFaq", () => {
  it("shows every question and a source link that opens safely", () => {
    render(<SenderReputationFaq />);
    for (const item of SENDER_REPUTATION_FAQ) {
      expect(screen.getByText(item.question)).toBeInTheDocument();
    }
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(SENDER_REPUTATION_FAQ.length);
    for (const l of links) expect(l).toHaveAttribute("rel", "noopener noreferrer");
  });
});
