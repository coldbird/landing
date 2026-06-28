import { render, screen } from "@testing-library/react";
import { CheckItem } from "@/components/home/shared/CheckItem";

describe("CheckItem", () => {
  it("renders its children inside a list item", () => {
    render(
      <ul>
        <CheckItem>Unlimited sequences</CheckItem>
      </ul>,
    );
    expect(screen.getByRole("listitem")).toHaveTextContent(
      "Unlimited sequences",
    );
  });
});
