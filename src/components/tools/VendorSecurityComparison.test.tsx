import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import { VendorSecurityComparison } from "./VendorSecurityComparison";

describe("VendorSecurityComparison", () => {
  it("rates no named vendor and carries no hard-coded coldBirds 'yes' marks", () => {
    const src = readFileSync("src/components/tools/VendorSecurityComparison.tsx", "utf8");
    expect(src).not.toMatch(/Instantly|Maildoso|Mailforge|ScaledMail|highlight/);
  });

  it("starts unanswered and scores only the rows the visitor answers", async () => {
    const user = userEvent.setup();
    render(<VendorSecurityComparison />);
    expect(screen.getByText(/0 of 25 criteria answered/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /^SOC 2 Type II: Not checked/ }));
    expect(screen.getByText(/1 of 25 criteria answered/)).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();
  });
});
