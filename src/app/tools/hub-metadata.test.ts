import { HUB_DESCRIPTION, HUB_TITLE } from "./hub-seo";

const BRAND_SUFFIX = " | coldBirds";

describe("/tools hub metadata", () => {
  it("fits search-result limits and names what visitors search for", () => {
    expect((HUB_TITLE + BRAND_SUFFIX).length).toBeLessThanOrEqual(60);
    expect(HUB_DESCRIPTION.length).toBeGreaterThanOrEqual(120);
    expect(HUB_DESCRIPTION.length).toBeLessThanOrEqual(160);
    expect(HUB_TITLE).toMatch(/DNS/);
    expect(HUB_DESCRIPTION).toMatch(/DMARC/);
    expect(HUB_DESCRIPTION).toMatch(/reputation/);
  });

  it("does not claim live results for the demo reputation check", () => {
    expect(HUB_DESCRIPTION).toMatch(/\(demo\)/);
  });
});
