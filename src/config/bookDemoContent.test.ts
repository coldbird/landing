import { BOOK_DEMO_CONTENT } from "@/config/content";

describe("BOOK_DEMO_CONTENT", () => {
  it("carries no unproven numbers, ratings or customer counts", () => {
    const text = JSON.stringify(BOOK_DEMO_CONTENT);
    expect(text).not.toMatch(/\d+\+\s*(agencies|businesses)/i);
    expect(text).not.toMatch(/\d+%/);
    expect(text).not.toMatch(/rated \d/i);
    expect(text).not.toMatch(/500K/i);
  });
});
