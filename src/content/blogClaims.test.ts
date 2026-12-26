import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const DIR = "src/content/blog";

describe("blog coldBirds call-to-action hooks", () => {
  it("never claim SOC 2 status for coldBirds", () => {
    for (const file of readdirSync(DIR).filter((f) => f.endsWith(".mdx"))) {
      const hooks = [...readFileSync(join(DIR, file), "utf8").matchAll(/hook="([^"]*)"/g)].map((m) => m[1]);
      for (const hook of hooks) {
        expect({ file, bad: /soc ?2/i.test(hook) }).toEqual({ file, bad: false });
      }
    }
  });
});

describe("blog body text about coldBirds", () => {
  const files = readdirSync(DIR).filter((f) => f.endsWith(".mdx"));
  it("never says coldBirds includes a dedicated VA or is the only provider with 1:1:1:3 isolation", () => {
    for (const file of files) {
      const src = readFileSync(join(DIR, file), "utf8");
      expect({ file, bad: /dedicated VA included|Included \(dedicated VA\)|Free with every account|No competitor offers this level of isolation|coldBirds uses (a )?1:1:1:3|Auto DNS on every provisioned domain|Unified dashboard for domains/i.test(src) }).toEqual({ file, bad: false });
    }
  });
});
