import { SENDER_REPUTATION_FAQ, generateSenderReputationFaqJsonLd } from "./sender-reputation-faq";

describe("sender reputation FAQ", () => {
  it("JSON-LD mirrors the visible FAQ exactly", () => {
    const ld = generateSenderReputationFaqJsonLd() as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    expect(ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text])).toEqual(
      SENDER_REPUTATION_FAQ.map((i) => [i.question, i.answer]),
    );
  });

  it("every answer has an https source and no coldBirds product claim", () => {
    for (const item of SENDER_REPUTATION_FAQ) {
      expect(item.sourceUrl.startsWith("https://")).toBe(true);
      expect(item.answer).not.toMatch(/coldbirds|guarantee|SOC ?2|uptime/i);
    }
  });

  it("says the demo score is simulated", () => {
    expect(SENDER_REPUTATION_FAQ.some((i) => /simulated/i.test(i.answer))).toBe(true);
  });
});
