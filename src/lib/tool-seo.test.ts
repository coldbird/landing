import { TOOLS } from "@/config/tools";
import { generateToolMetadata } from "@/lib/tool-seo";

const BRAND_SUFFIX = " | coldBirds";

describe("generateToolMetadata", () => {
  it("keeps the default title and description for tools without overrides", () => {
    const tool = TOOLS.find((t) => !t.seoTitle)!;
    const meta = generateToolMetadata(tool);
    expect(meta.title).toBe(`${tool.name} — Tool`);
    expect(meta.description).toBe(tool.description);
  });

  it("sender-reputation-checker title and description fit search-result limits", () => {
    const tool = TOOLS.find((t) => t.slug === "sender-reputation-checker")!;
    const meta = generateToolMetadata(tool);
    const title = String(meta.title);
    const description = String(meta.description);
    expect((title + BRAND_SUFFIX).length).toBeLessThanOrEqual(60);
    expect(title.toLowerCase()).toContain("check domain reputation");
    expect(description.length).toBeGreaterThanOrEqual(140);
    expect(description.length).toBeLessThanOrEqual(155);
    expect(description.toLowerCase()).toContain("check");
    expect(description.toLowerCase()).toContain("domain");
  });

  it("dns-record-generator title and description fit search-result limits and name the records people search for", () => {
    const tool = TOOLS.find((t) => t.slug === "dns-record-generator")!;
    const meta = generateToolMetadata(tool);
    const title = String(meta.title);
    const description = String(meta.description);
    expect((title + BRAND_SUFFIX).length).toBeLessThanOrEqual(60);
    expect(title).toMatch(/DMARC/);
    expect(title).toMatch(/DKIM/);
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(description).toMatch(/DMARC/);
  });
});

describe("cold-email-roi-calculator metadata", () => {
  it("title and description fit search-result limits and name the query", () => {
    const tool = TOOLS.find((t) => t.slug === "cold-email-roi-calculator")!;
    const meta = generateToolMetadata(tool);
    const title = String(meta.title);
    const description = String(meta.description);
    expect((title + BRAND_SUFFIX).length).toBeLessThanOrEqual(60);
    expect(title.toLowerCase()).toContain("cold email roi calculator");
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(155);
  });
});

describe("email-header-analyzer metadata", () => {
  it("title and description fit search-result limits and name the query", () => {
    const tool = TOOLS.find((t) => t.slug === "email-header-analyzer")!;
    const meta = generateToolMetadata(tool);
    const title = String(meta.title);
    const description = String(meta.description);
    expect((title + BRAND_SUFFIX).length).toBeLessThanOrEqual(60);
    expect(title.toLowerCase()).toContain("analyze email headers");
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(165);
    expect(description.toLowerCase()).not.toContain("reputation");
  });
});
