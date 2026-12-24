import { render, screen } from "@testing-library/react";
import { ToolPageShell } from "../tools/ToolPageShell";
import { BlogPostShell } from "../blog/BlogPostShell";
import { TOOLS } from "../../config/tools";
import { BLOGS } from "../../config/blogs";

const mockOpen = jest.fn();
jest.mock("../booking", () => ({
  useStrategyCall: () => ({ openFormPopupDirect: mockOpen }),
}));
jest.mock("posthog-js", () => ({ __esModule: true, default: { capture: jest.fn() } }));
jest.mock("next/image", () => ({
  __esModule: true,
  // eslint-disable-next-line @next/next/no-img-element
  default: (p: { alt: string; src: string }) => <img alt={p.alt} src={p.src} />,
}));

describe("book-a-call button on tool and blog pages", () => {
  it("tool page keeps the sign-up link and adds the strategy-call button", () => {
    const tool = TOOLS[0];
    render(<ToolPageShell tool={tool}>x</ToolPageShell>);
    expect(screen.getByRole("link", { name: tool.ctaText })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Book a 1-1 strategy call" })).toBeTruthy();
  });

  it("blog page keeps the sign-up link and adds the strategy-call button", () => {
    const blog = BLOGS[0];
    render(<BlogPostShell blog={blog}>x</BlogPostShell>);
    expect(screen.getByRole("link", { name: blog.ctaText })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Book a 1-1 strategy call" })).toBeTruthy();
  });
});
