import { readFileSync } from "node:fs";

describe("cold-email-infrastructure-tools post links to the free tools", () => {
  const src = readFileSync("src/content/blog/cold-email-infrastructure-tools.mdx", "utf8");
  it("links the DNS generator and the sender reputation checker", () => {
    expect(src).toContain("](/tools/dns-record-generator)");
    expect(src).toContain("](/tools/sender-reputation-checker)");
  });
  it("calls the sender reputation checker a preview, not a live lookup", () => {
    expect(src).toMatch(/Sender Reputation Checker\]\(\/tools\/sender-reputation-checker\)\*\* — Free demo score preview/);
  });
});
