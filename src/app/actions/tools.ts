"use server";

// ──────────────────────────────────────────────────────────────
// Server actions for free SEO tools
// Runs server-side to keep API keys / DNS lookups off the client
// ──────────────────────────────────────────────────────────────

/* ── Shared helpers ───────────────────────────────────────── */

interface DnsRecord {
  name: string;
  type: number;
  TTL: number;
  data: string;
}

interface DnsResponse {
  Status: number;
  Answer?: DnsRecord[];
}

async function dnsLookup(
  domain: string,
  type: "TXT" | "MX" | "A" | "AAAA" | "CNAME" | "PTR" = "TXT",
): Promise<DnsRecord[]> {
  const url = `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=${type}`;
  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) return [];
  const data: DnsResponse = await res.json();
  return data.Answer ?? [];
}

function extractTxtValues(records: DnsRecord[]): string[] {
  return records.map((r) => r.data.replace(/^"|"$/g, ""));
}

/* ── T3: Email Deliverability Score ──────────────────────── */

export interface DeliverabilityCheck {
  name: string;
  status: "pass" | "warn" | "fail";
  score: number;
  maxScore: number;
  detail: string;
  fix?: string;
}

export interface DeliverabilityResult {
  domain: string;
  totalScore: number;
  maxScore: number;
  grade: string;
  checks: DeliverabilityCheck[];
}

export async function checkDeliverabilityScore(
  domain: string,
): Promise<DeliverabilityResult> {
  const cleaned = domain
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "");

  if (cleaned.length < 3 || !cleaned.includes(".")) {
    throw new Error("Invalid domain");
  }

  const [txtRecords, mxRecords] = await Promise.all([
    dnsLookup(cleaned, "TXT"),
    dnsLookup(cleaned, "MX"),
  ]);

  const dmarcRecords = await dnsLookup(`_dmarc.${cleaned}`, "TXT");
  const txtValues = extractTxtValues(txtRecords);
  const dmarcValues = extractTxtValues(dmarcRecords);

  const checks: DeliverabilityCheck[] = [];

  // 1. SPF (20 pts)
  const spf = txtValues.find((v) => v.startsWith("v=spf1"));
  if (spf) {
    const hasAll = /[-~?+]all/.test(spf);
    const isStrict = /-all/.test(spf);
    checks.push({
      name: "SPF Record",
      status: isStrict ? "pass" : hasAll ? "warn" : "warn",
      score: isStrict ? 20 : 12,
      maxScore: 20,
      detail: spf.length > 80 ? spf.slice(0, 80) + "…" : spf,
      fix: isStrict ? undefined : "Use '-all' (hard fail) instead of '~all' for stricter SPF.",
    });
  } else {
    checks.push({
      name: "SPF Record",
      status: "fail",
      score: 0,
      maxScore: 20,
      detail: "No SPF record found.",
      fix: "Add a TXT record: v=spf1 include:<your-provider> -all",
    });
  }

  // 2. DKIM (20 pts) — we look for common selectors
  const dkimSelectors = ["google", "selector1", "selector2", "default", "k1", "mail"];
  let dkimFound = false;
  for (const sel of dkimSelectors) {
    const dkimRecs = await dnsLookup(`${sel}._domainkey.${cleaned}`, "TXT");
    const dkimVals = extractTxtValues(dkimRecs);
    if (dkimVals.some((v) => v.includes("v=DKIM1") || v.includes("p="))) {
      dkimFound = true;
      checks.push({
        name: "DKIM Record",
        status: "pass",
        score: 20,
        maxScore: 20,
        detail: `DKIM found via selector: ${sel}`,
      });
      break;
    }
  }
  if (!dkimFound) {
    checks.push({
      name: "DKIM Record",
      status: "fail",
      score: 0,
      maxScore: 20,
      detail: "No DKIM record found for common selectors.",
      fix: "Configure DKIM signing in your email provider and publish the public key as a TXT record.",
    });
  }

  // 3. DMARC (20 pts)
  const dmarc = dmarcValues.find((v) => v.startsWith("v=DMARC1"));
  if (dmarc) {
    const policyMatch = dmarc.match(/p=(\w+)/);
    const policy = policyMatch?.[1] ?? "none";
    const isStrong = policy === "reject" || policy === "quarantine";
    checks.push({
      name: "DMARC Policy",
      status: isStrong ? "pass" : "warn",
      score: isStrong ? 20 : 10,
      maxScore: 20,
      detail: `Policy: p=${policy}`,
      fix: isStrong ? undefined : "Upgrade DMARC policy to 'quarantine' or 'reject' for stronger protection.",
    });
  } else {
    checks.push({
      name: "DMARC Policy",
      status: "fail",
      score: 0,
      maxScore: 20,
      detail: "No DMARC record found.",
      fix: "Add a TXT record at _dmarc.yourdomain.com: v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com",
    });
  }

  // 4. MX Records (15 pts)
  if (mxRecords.length > 0) {
    const providers = mxRecords.map((r) => r.data).join(", ");
    checks.push({
      name: "MX Records",
      status: "pass",
      score: 15,
      maxScore: 15,
      detail: `${mxRecords.length} MX record(s): ${providers.length > 80 ? providers.slice(0, 80) + "…" : providers}`,
    });
  } else {
    checks.push({
      name: "MX Records",
      status: "fail",
      score: 0,
      maxScore: 15,
      detail: "No MX records found.",
      fix: "Add MX records pointing to your email provider.",
    });
  }

  // 5. MTA-STS (10 pts)
  const mtaSts = await dnsLookup(`_mta-sts.${cleaned}`, "TXT");
  const mtaStsVals = extractTxtValues(mtaSts);
  if (mtaStsVals.some((v) => v.includes("v=STSv1"))) {
    checks.push({
      name: "MTA-STS",
      status: "pass",
      score: 10,
      maxScore: 10,
      detail: "MTA-STS is configured.",
    });
  } else {
    checks.push({
      name: "MTA-STS",
      status: "warn",
      score: 0,
      maxScore: 10,
      detail: "MTA-STS not configured.",
      fix: "Publish an MTA-STS policy to enforce TLS for inbound email.",
    });
  }

  // 6. BIMI (5 pts)
  const bimi = await dnsLookup(`default._bimi.${cleaned}`, "TXT");
  const bimiVals = extractTxtValues(bimi);
  if (bimiVals.some((v) => v.includes("v=BIMI1"))) {
    checks.push({
      name: "BIMI Record",
      status: "pass",
      score: 5,
      maxScore: 5,
      detail: "BIMI is configured — brand logo in inbox.",
    });
  } else {
    checks.push({
      name: "BIMI Record",
      status: "warn",
      score: 0,
      maxScore: 5,
      detail: "No BIMI record found.",
      fix: "Add BIMI to display your brand logo next to emails in supported inboxes.",
    });
  }

  // 7. Reverse DNS / PTR hint via A record (10 pts)
  const aRecords = await dnsLookup(cleaned, "A");
  if (aRecords.length > 0) {
    checks.push({
      name: "A Record (IP Resolution)",
      status: "pass",
      score: 10,
      maxScore: 10,
      detail: `Resolves to ${aRecords[0].data}`,
    });
  } else {
    checks.push({
      name: "A Record (IP Resolution)",
      status: "warn",
      score: 5,
      maxScore: 10,
      detail: "No A record found — may indicate DNS misconfiguration.",
    });
  }

  const totalScore = checks.reduce((s, c) => s + c.score, 0);
  const maxScore = checks.reduce((s, c) => s + c.maxScore, 0);
  const pct = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;

  let grade: string;
  if (pct >= 90) grade = "A";
  else if (pct >= 80) grade = "B";
  else if (pct >= 65) grade = "C";
  else if (pct >= 50) grade = "D";
  else grade = "F";

  return {
    domain: cleaned,
    totalScore,
    maxScore,
    grade,
    checks,
  };
}

/* ── T1: Cold Email Template Grader ──────────────────────── */

export interface EmailGradeCategory {
  name: string;
  score: number;
  maxScore: number;
  status: "good" | "ok" | "poor";
  feedback: string;
  tip?: string;
}

export interface EmailGradeResult {
  overallScore: number;
  overallGrade: string;
  categories: EmailGradeCategory[];
  wordCount: number;
  readingLevel: string;
  estimatedReadTime: string;
}

export async function gradeEmailTemplate(
  emailBody: string,
  subjectLine: string,
): Promise<EmailGradeResult> {
  // We run this server-side for extensibility (future: AI scoring, link checking)

  const body = emailBody.trim();
  const subject = subjectLine.trim();
  const words = body.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = body.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const avgWordsPerSentence = sentences.length > 0 ? wordCount / sentences.length : wordCount;

  // Reading level (Flesch-Kincaid approximation)
  const syllableCount = words.reduce((count, word) => {
    const cleaned = word.toLowerCase().replace(/[^a-z]/g, "");
    if (cleaned.length <= 3) return count + 1;
    const vowelGroups = cleaned.match(/[aeiouy]+/gi) ?? [];
    return count + Math.max(1, vowelGroups.length);
  }, 0);
  const fkGrade = 0.39 * avgWordsPerSentence + 11.8 * (syllableCount / Math.max(1, wordCount)) - 15.59;
  const readingLevel = fkGrade <= 6 ? "Easy (6th grade)" : fkGrade <= 9 ? "Medium (8th grade)" : fkGrade <= 12 ? "Hard (12th grade)" : "Very Hard (college)";
  const estimatedReadTime = `${Math.max(1, Math.ceil(wordCount / 200))} min`;

  const categories: EmailGradeCategory[] = [];

  // 1. Length (15 pts): ideal 50–125 words
  const lengthScore = wordCount >= 50 && wordCount <= 125 ? 15 : wordCount >= 30 && wordCount <= 175 ? 10 : wordCount < 20 ? 3 : 5;
  categories.push({
    name: "Length",
    score: lengthScore,
    maxScore: 15,
    status: lengthScore >= 12 ? "good" : lengthScore >= 8 ? "ok" : "poor",
    feedback: `${wordCount} words. ${wordCount < 50 ? "Too short — may lack context." : wordCount > 125 ? "Too long — consider trimming." : "Ideal length for cold email."}`,
    tip: wordCount > 125 ? "Aim for 50–125 words. Every word should earn its place." : undefined,
  });

  // 2. Personalization (20 pts)
  const personalizationTokens = [/\{\{.*?\}\}/, /\[first.?name\]/i, /\[company\]/i, /\[name\]/i];
  const contextualPersonalization = [/I saw your/i, /I noticed/i, /your (post|article|talk|podcast|linkedin|tweet)/i, /congrat/i, /loved your/i, /your (company|team|product)/i];
  const hasTokens = personalizationTokens.some((r) => r.test(body));
  const contextMatches = contextualPersonalization.filter((r) => r.test(body)).length;
  const personalScore = Math.min(20, (hasTokens ? 8 : 0) + contextMatches * 4);
  categories.push({
    name: "Personalization",
    score: personalScore,
    maxScore: 20,
    status: personalScore >= 14 ? "good" : personalScore >= 8 ? "ok" : "poor",
    feedback: `${hasTokens ? "Merge tags detected." : "No merge tags found."} ${contextMatches > 0 ? `${contextMatches} contextual reference(s).` : "No contextual references."}`,
    tip: personalScore < 14 ? "Reference something specific about the prospect — their post, role, company news, or mutual connection." : undefined,
  });

  // 3. CTA Clarity (15 pts)
  const ctaPatterns = [/\?/g, /interested in/i, /open to/i, /would you/i, /worth a (chat|call|conversation)/i, /15 min/i, /quick call/i, /schedule/i, /calendar/i, /free to/i, /available/i];
  const questionMarks = (body.match(/\?/g) ?? []).length;
  const hasClearCta = ctaPatterns.slice(1).some((r) => r.test(body));
  const ctaScore = hasClearCta ? (questionMarks === 1 ? 15 : questionMarks <= 2 ? 12 : 8) : questionMarks > 0 ? 6 : 2;
  categories.push({
    name: "CTA Clarity",
    score: ctaScore,
    maxScore: 15,
    status: ctaScore >= 12 ? "good" : ctaScore >= 6 ? "ok" : "poor",
    feedback: `${questionMarks} question(s). ${hasClearCta ? "Clear call-to-action detected." : "No clear CTA found."}`,
    tip: ctaScore < 12 ? "End with exactly ONE low-friction question. 'Open to a 15-min chat this week?' outperforms multi-CTA emails." : undefined,
  });

  // 4. Spam Risk (15 pts — higher = less spam risk)
  const SPAM_WORDS = ["free", "guarantee", "act now", "limited time", "click here", "buy now",
    "no obligation", "risk-free", "winner", "congratulations", "urgent", "exclusive deal",
    "order now", "cash", "profit", "income", "earn money", "double your", "miracle",
    "100%", "!!!"];
  const bodyLower = body.toLowerCase();
  const spamHits = SPAM_WORDS.filter((w) => bodyLower.includes(w));
  const capsRatio = (body.match(/[A-Z]/g) ?? []).length / Math.max(1, body.length);
  const exclamations = (body.match(/!/g) ?? []).length;
  const linkCount = (body.match(/https?:\/\//g) ?? []).length;
  let spamScore = 15;
  spamScore -= spamHits.length * 2;
  spamScore -= capsRatio > 0.3 ? 4 : capsRatio > 0.15 ? 2 : 0;
  spamScore -= exclamations > 2 ? 3 : exclamations > 0 ? 1 : 0;
  spamScore -= linkCount > 1 ? 3 : linkCount > 0 ? 1 : 0;
  spamScore = Math.max(0, Math.min(15, spamScore));
  categories.push({
    name: "Spam Risk",
    score: spamScore,
    maxScore: 15,
    status: spamScore >= 12 ? "good" : spamScore >= 7 ? "ok" : "poor",
    feedback: `${spamHits.length > 0 ? `Spam words found: ${spamHits.join(", ")}.` : "No spam trigger words."} ${linkCount} link(s), ${exclamations} exclamation(s).`,
    tip: spamScore < 12 ? "Remove spam trigger words, limit links to ≤1, and avoid ALL CAPS or excessive exclamation marks." : undefined,
  });

  // 5. Reading Level (10 pts)
  const readScore = fkGrade <= 8 ? 10 : fkGrade <= 10 ? 7 : fkGrade <= 12 ? 4 : 2;
  categories.push({
    name: "Readability",
    score: readScore,
    maxScore: 10,
    status: readScore >= 8 ? "good" : readScore >= 5 ? "ok" : "poor",
    feedback: `${readingLevel}. Avg ${avgWordsPerSentence.toFixed(1)} words/sentence.`,
    tip: readScore < 8 ? "Use shorter sentences (≤15 words). Write like you're texting a smart colleague, not drafting a legal brief." : undefined,
  });

  // 6. Subject Line (15 pts)
  let subjectScore = 0;
  if (subject.length > 0) {
    const subjectWords = subject.split(/\s+/).length;
    const subjectLen = subject.length;
    const goodLength = subjectLen >= 15 && subjectLen <= 50;
    const hasPersonalization = /\{\{|name|company/i.test(subject);
    const isQuestion = subject.endsWith("?");
    const lowercaseStart = /^[a-z]/.test(subject);
    subjectScore += goodLength ? 5 : 2;
    subjectScore += hasPersonalization ? 4 : 0;
    subjectScore += isQuestion ? 3 : 0;
    subjectScore += lowercaseStart ? 2 : 0;
    subjectScore += subjectWords <= 7 ? 1 : 0;
    subjectScore = Math.min(15, subjectScore);
  }
  categories.push({
    name: "Subject Line",
    score: subjectScore,
    maxScore: 15,
    status: subjectScore >= 12 ? "good" : subjectScore >= 7 ? "ok" : "poor",
    feedback: subject.length === 0 ? "No subject line provided." : `${subject.length} chars, ${subject.split(/\s+/).length} words. ${/^[a-z]/.test(subject) ? "Lowercase start ✓" : "Starts with uppercase."}`,
    tip: subjectScore < 12 ? "Keep subjects under 50 chars, use lowercase start, personalize with {{firstName}}, and try a question format." : undefined,
  });

  // 7. Mobile-Friendliness (10 pts)
  const lineCount = body.split("\n").filter((l) => l.trim().length > 0).length;
  const longestLine = Math.max(...body.split("\n").map((l) => l.length));
  const hasShortParagraphs = lineCount >= 3;
  const mobileScore = (longestLine <= 60 ? 4 : longestLine <= 80 ? 2 : 0) + (hasShortParagraphs ? 3 : 1) + (wordCount <= 125 ? 3 : 1);
  categories.push({
    name: "Mobile-Friendly",
    score: Math.min(10, mobileScore),
    maxScore: 10,
    status: mobileScore >= 8 ? "good" : mobileScore >= 5 ? "ok" : "poor",
    feedback: `${lineCount} paragraph blocks. Longest line: ${longestLine} chars.`,
    tip: mobileScore < 8 ? "Keep paragraphs to 1–2 sentences. Avoid wide lines (>60 chars). The preview pane on mobile is ~40 chars wide." : undefined,
  });

  const overallScore = categories.reduce((s, c) => s + c.score, 0);
  const maxTotal = categories.reduce((s, c) => s + c.maxScore, 0);
  const pct = (overallScore / maxTotal) * 100;
  const overallGrade = pct >= 85 ? "A" : pct >= 70 ? "B" : pct >= 55 ? "C" : pct >= 40 ? "D" : "F";

  return {
    overallScore: Math.round(pct),
    overallGrade,
    categories,
    wordCount,
    readingLevel,
    estimatedReadTime,
  };
}

/* ── T2: DMARC Report Analyzer ───────────────────────────── */

export interface DmarcSourceRow {
  sourceIp: string;
  count: number;
  spfResult: string;
  spfDomain: string;
  dkimResult: string;
  dkimDomain: string;
  disposition: string;
  headerFrom: string;
}

export interface DmarcReportResult {
  orgName: string;
  reportId: string;
  dateRange: string;
  domain: string;
  policy: string;
  totalEmails: number;
  passCount: number;
  failCount: number;
  sources: DmarcSourceRow[];
}

export async function parseDmarcReport(
  xmlContent: string,
): Promise<DmarcReportResult> {
  // Server-side XML parsing — no browser APIs needed
  // We use regex-based parsing to avoid needing an XML library,
  // since DMARC aggregate reports follow a strict schema

  const tag = (name: string, xml: string): string => {
    const match = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
    return match?.[1]?.trim() ?? "";
  };

  const tagAll = (name: string, xml: string): string[] => {
    const matches: string[] = [];
    const re = new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, "g");
    let m;
    while ((m = re.exec(xml)) !== null) {
      matches.push(m[1].trim());
    }
    return matches;
  };

  const orgName = tag("org_name", xmlContent);
  const reportId = tag("report_id", xmlContent);
  const domain = tag("domain", tag("policy_published", xmlContent));
  const policy = tag("p", tag("policy_published", xmlContent));

  const dateRangeXml = tag("date_range", xmlContent);
  const begin = tag("begin", dateRangeXml);
  const end = tag("end", dateRangeXml);
  const beginDate = begin ? new Date(Number(begin) * 1000).toISOString().split("T")[0] : "—";
  const endDate = end ? new Date(Number(end) * 1000).toISOString().split("T")[0] : "—";

  const records = tagAll("record", xmlContent);
  const sources: DmarcSourceRow[] = records.map((rec) => {
    const row = tag("row", rec);
    const sourceIp = tag("source_ip", row);
    const count = Number(tag("count", row)) || 0;
    const policyEval = tag("policy_evaluated", row);
    const disposition = tag("disposition", policyEval);
    const spfResult = tag("spf", policyEval);
    const dkimResult = tag("dkim", policyEval);

    const authResults = tag("auth_results", rec);
    const spfDomain = tag("domain", tag("spf", authResults));
    const dkimDomain = tag("domain", tag("dkim", authResults));

    return {
      sourceIp,
      count,
      spfResult,
      spfDomain,
      dkimResult,
      dkimDomain,
      disposition,
      headerFrom: tag("header_from", tag("identifiers", rec)) || domain,
    };
  });

  const totalEmails = sources.reduce((s, r) => s + r.count, 0);
  const passCount = sources
    .filter((r) => r.spfResult === "pass" && r.dkimResult === "pass")
    .reduce((s, r) => s + r.count, 0);
  const failCount = totalEmails - passCount;

  return {
    orgName,
    reportId,
    dateRange: `${beginDate} → ${endDate}`,
    domain,
    policy,
    totalEmails,
    passCount,
    failCount,
    sources,
  };
}
