import { FINAL_CTA_CONTENT, OFFER_CONTENT, RISK_CONTENT } from "@/config/content";

describe("/infra page copy", () => {
  it("carries no unproven customer counts, guarantees, scarcity or value claims", () => {
    const text = JSON.stringify({ FINAL_CTA_CONTENT, OFFER_CONTENT, RISK_CONTENT });
    expect(text).not.toMatch(/\d+\+\s*(agencies|businesses)/i);
    expect(text).not.toMatch(/new teams per month|spots fill up|cohort/i);
    expect(text).not.toMatch(/guarantee/i);
    expect(text).not.toMatch(/\$490/);
    expect(text).not.toMatch(/\d+%\+?\s*inbox/i);
    expect(text).not.toMatch(/zero domains lost/i);
  });
});
