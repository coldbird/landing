import { readdirSync, readFileSync } from "node:fs";

const DIR = "src/content/blog";
const ctas = readdirSync(DIR)
  .filter((f) => f.endsWith(".mdx"))
  .flatMap((f) => {
    const src = readFileSync(`${DIR}/${f}`, "utf8");
    return [...src.matchAll(/<ConversionCta\s+hook="([^"]*)"\s+text="([^"]*)"/g)].map((m) => ({
      file: f,
      hook: m[1],
      text: m[2],
    }));
  });

describe("inline blog CTA boxes", () => {
  it("finds the CTA boxes", () => {
    expect(ctas.length).toBeGreaterThan(30);
  });
  it("state the current offer, not the old infrastructure promises", () => {
    for (const c of ctas) {
      expect(`${c.file}: ${c.text}`).not.toMatch(/isolated mailboxes/i);
      expect(`${c.file}: ${c.hook}`).not.toMatch(/dedicated VA|1:1:1:3|85.95%|isolat|dedicated IP|in under an hour|within minutes|within hours|SOC ?2/i);
    }
  });
});
