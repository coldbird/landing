import {
  captureFirstTouchAttribution,
  getAttribution,
  sanitizeAttribution,
} from "@/lib/attribution";

describe("sanitizeAttribution", () => {
  it("keeps only allowlisted keys, trims and drops empties", () => {
    expect(
      sanitizeAttribution({
        utm_source: "  google ",
        utm_medium: "   ",
        utm_campaign: "spring",
        evil: "x",
        hs_note_body: "<script>",
      }),
    ).toEqual({ utm_source: "google", utm_campaign: "spring" });
  });

  it("forces strings and caps length at 200", () => {
    const out = sanitizeAttribution({
      utm_source: 42,
      utm_medium: { a: 1 },
      landing_page: "a".repeat(500),
    });
    expect(out).toEqual({ landing_page: "a".repeat(200) });
  });

  it("returns an empty object for non-objects", () => {
    expect(sanitizeAttribution(null)).toEqual({});
    expect(sanitizeAttribution("x")).toEqual({});
    expect(sanitizeAttribution(undefined)).toEqual({});
  });
});

describe("captureFirstTouchAttribution", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, "", "/");
    Object.defineProperty(document, "referrer", {
      value: "",
      configurable: true,
    });
  });

  it("stores utm params, external referrer without query, and landing path", () => {
    window.history.pushState({}, "", "/pricing?utm_source=li&utm_medium=cpc&utm_campaign=q1&email=a@b.c");
    Object.defineProperty(document, "referrer", {
      value: "https://www.google.com/search?q=secret",
      configurable: true,
    });
    captureFirstTouchAttribution();
    expect(getAttribution()).toEqual({
      utm_source: "li",
      utm_medium: "cpc",
      utm_campaign: "q1",
      first_referrer: "www.google.com/search",
      landing_page: "/pricing",
    });
  });

  it("ignores a same-host referrer", () => {
    Object.defineProperty(document, "referrer", {
      value: `${window.location.origin}/blog`,
      configurable: true,
    });
    captureFirstTouchAttribution();
    expect(getAttribution()).toEqual({ landing_page: "/" });
  });

  it("never overwrites an existing record", () => {
    window.history.pushState({}, "", "/a?utm_source=first");
    captureFirstTouchAttribution();
    window.history.pushState({}, "", "/b?utm_source=second");
    captureFirstTouchAttribution();
    expect(getAttribution()).toEqual({ utm_source: "first", landing_page: "/a" });
  });
});
