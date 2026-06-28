import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FaqSection } from "@/components/home/FaqSection";
import { FAQ_ITEMS } from "@/config/home-content";

describe("FaqSection", () => {
  it("opens the first question by default", () => {
    render(<FaqSection />);
    expect(
      screen.getByRole("button", { name: FAQ_ITEMS[0].question }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(FAQ_ITEMS[0].answer)).toBeInTheDocument();
  });

  it("keeps the remaining questions collapsed", () => {
    render(<FaqSection />);
    expect(
      screen.getByRole("button", { name: FAQ_ITEMS[1].question }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(FAQ_ITEMS[1].answer)).not.toBeInTheDocument();
  });

  it("expands a clicked question and collapses the previously open one", async () => {
    const user = userEvent.setup();
    render(<FaqSection />);

    await user.click(
      screen.getByRole("button", { name: FAQ_ITEMS[1].question }),
    );

    expect(
      screen.getByRole("button", { name: FAQ_ITEMS[1].question }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(FAQ_ITEMS[1].answer)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: FAQ_ITEMS[0].question }),
    ).toHaveAttribute("aria-expanded", "false");
  });
});
