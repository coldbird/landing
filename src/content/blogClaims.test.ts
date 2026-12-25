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
