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

import { DREAM_STATE_CONTENT } from "@/config/content";
import { TOOLS } from "@/config/tools";
import { readFileSync } from "node:fs";

describe("/infra dream-state and tool CTA copy", () => {
  it("has no unproven placement, ROI or blacklist outcome claims", () => {
    const section = readFileSync("src/components/sections/DreamStateSection.tsx", "utf8");
    const text = JSON.stringify(DREAM_STATE_CONTENT) + section;
    expect(text).not.toMatch(/\d+%\+?\s*inbox/i);
    expect(text).not.toMatch(/zero (domains|blacklisted)/i);
    expect(text).not.toMatch(/\d+:1/);
  });
  it("tool pages do not claim a SOC 2 report or a fixed inbox placement rate", () => {
    const text = JSON.stringify(TOOLS);
    expect(text).not.toMatch(/SOC2 Type II report/i);
    expect(text).not.toMatch(/95%\+ inbox/i);
  });
});

import { PRICING_CONTENT } from "@/config/content";

describe("/infra pricing copy", () => {
  it("has no invented pipeline or return-on-spend figures", () => {
    const text = JSON.stringify(PRICING_CONTENT);
    expect(text).not.toMatch(/\d+:1 return/i);
    expect(text).not.toMatch(/pipeline/i);
    expect(text).not.toMatch(/across coldBirds customers/i);
  });
});

describe("demo tool pages say their results are simulated", () => {
  it("domain health and blacklist tools do not claim live checks or 100+ lists", () => {
    for (const slug of ["domain-health-checker", "blacklist-checker"]) {
      const tool = TOOLS.find((t) => t.slug === slug)!;
      const text = `${tool.seoTitle} ${tool.seoDescription} ${tool.description} ${tool.shortDescription}`;
      expect(text).toMatch(/simulated|demo/i);
      expect(text).not.toMatch(/100\+|instant|actionable/i);
    }
  });
  it("blacklist tool component does not promise 100+ lists", () => {
    const src = readFileSync("src/components/tools/BlacklistChecker.tsx", "utf8");
    expect(src).not.toMatch(/100\+/);
  });
});

describe("inbox placement and ICP tool pages", () => {
  it("use real-query titles and the current 15-day trial CTA, not old mailbox offers", () => {
    for (const slug of ["inbox-placement-test", "icp-finder"]) {
      const tool = TOOLS.find((t) => t.slug === slug)!;
      expect(tool.seoTitle).toBeTruthy();
      expect(tool.seoDescription).toBeTruthy();
      expect(tool.ctaText).toMatch(/15-day free trial/);
      expect(tool.conversionHook).not.toMatch(/infrastructure|auto-suspends|20 free/i);
    }
  });
});

describe("blog call-to-action boxes match the current offer", () => {
  const blogs = readFileSync("src/config/blogs.ts", "utf8");
  const hooks = [...blogs.matchAll(/conversionHook:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
  it("read every blog hook", () => {
    expect(hooks.length).toBeGreaterThan(40);
  });
  it("no hook uses the old isolation, VA or stack-consolidation claims", () => {
    for (const hook of hooks) {
      expect(hook).not.toMatch(/1:1:1:3|dedicated VA|VA support|20 isolated|bot networks|\$2,100|unifies|per-client isolation|auto-configures|the moment you register|auto-suspend|inbox-rate threshold|on Cloudflare|bulk warmup|real Google Workspace/i);
    }
  });
  it("the button says the 15-day free trial, not the old 20 isolated mailboxes", () => {
    expect(blogs).not.toMatch(/Start Free with 20 Isolated Mailboxes/);
  });
});

describe("tools and blog index pages and site description match the current offer", () => {
  const files = ["src/app/tools/page.tsx", "src/app/blog/page.tsx", "src/config/site.ts"];
  it("no old VA, isolation or 20-free-mailboxes claims", () => {
    for (const f of files) {
      expect(readFileSync(f, "utf8")).not.toMatch(/dedicated VA|20 free mailboxes|20 Free Mailboxes|20 Mailboxes|provisions isolated/);
    }
  });
});

describe("tool page conversion hooks and CTAs", () => {
  it("do not claim 1:1:1:3 isolation and do not send visitors to the old /infra isolation section", () => {
    const text = JSON.stringify(TOOLS.map((t) => [t.conversionHook, t.ctaText, t.ctaHref]));
    expect(text).not.toMatch(/1:1:1:3/);
    expect(text).not.toMatch(/#isolation/);
  });
});

describe("tool page buttons and hooks use the current offer", () => {
  it("no '20 Free Mailboxes' button and no 'Growth plan' hook", () => {
    const text = JSON.stringify(TOOLS.map((t) => [t.conversionHook, t.ctaText]));
    expect(text).not.toMatch(/20 Free Mailboxes|Growth plan/i);
  });
  it("sender reputation checker tips do not claim 1 mailbox : 1 domain : 1 IP isolation", () => {
    const src = readFileSync("src/components/tools/SenderReputationChecker.tsx", "utf8");
    expect(src).not.toMatch(/1 mailbox : 1 domain : 1 IP/);
  });
});
