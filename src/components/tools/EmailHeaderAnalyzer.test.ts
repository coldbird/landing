import { parseHeaders } from "./EmailHeaderAnalyzer";

const RAW = [
  "Received: from b.example.com (b.example.com [1.2.3.4])",
  "\tby mx.google.com with ESMTPS id x1;",
  "\tFri, 25 Dec 2026 10:00:09 +0000",
  "Received: from a.example.com by b.example.com with SMTP; Fri, 25 Dec 2026 10:00:04 +0000",
  "Received: from client by a.example.com with SMTP; Fri, 25 Dec 2026 10:00:00 +0000",
  "Authentication-Results: mx.google.com; spf=pass; dkim=pass; dmarc=pass",
  "From: a@example.com",
  "Subject: hello",
].join("\n");

describe("parseHeaders", () => {
  it("computes hop delays from Received timestamps, not fixed numbers", () => {
    const r = parseHeaders(RAW);
    expect(r.hops).toHaveLength(3);
    expect(r.hops[0].delay).toBe("5s");
    expect(r.hops[1].delay).toBe("4s");
    expect(r.hops[2].delay).toBe("n/a");
    expect(r.totalDelay).toBe("9s");
  });

  it("unfolds continuation lines so the folded Received header parses", () => {
    const r = parseHeaders(RAW);
    expect(r.hops[0].to).toBe("mx.google.com");
    expect(r.tls).toBe(true);
  });

  it("reports n/a when no timestamps exist", () => {
    const r = parseHeaders("Received: from a by b\nFrom: x@y.z");
    expect(r.totalDelay).toBe("n/a");
    expect(r.hops[0].delay).toBe("n/a");
  });
});
