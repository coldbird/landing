import { getPillar, HOME_PILLARS } from "@/config/home-content";

describe("getPillar", () => {
  it("returns the pillar matching a known id", () => {
    const pillar = getPillar("ai");
    expect(pillar.id).toBe("ai");
    expect(pillar.eyebrow).toBe("AI — meet Bird");
  });

  it("resolves every declared pillar id", () => {
    for (const declared of HOME_PILLARS) {
      expect(getPillar(declared.id).id).toBe(declared.id);
    }
  });

  it("throws a descriptive error for an unknown id", () => {
    expect(() => getPillar("does-not-exist")).toThrow(
      "Unknown home pillar: does-not-exist",
    );
  });
});
