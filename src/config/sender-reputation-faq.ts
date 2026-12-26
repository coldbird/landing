/**
 * FAQ for /tools/sender-reputation-checker. The page and its FAQPage JSON-LD are both
 * built from this list, so the visible text and the structured data cannot drift.
 * Every answer states only what the linked public documentation says; nothing about coldBirds.
 */
export interface ReputationFaqItem {
  readonly question: string;
  readonly answer: string;
  readonly sourceLabel: string;
  readonly sourceUrl: string;
}

export const SENDER_REPUTATION_FAQ: readonly ReputationFaqItem[] = [
  {
    question: "How do I check my domain reputation?",
    answer:
      "Set up Google Postmaster Tools and verify your sending domain. Its dashboards show spam rate, reputation, message authentication and delivery errors for the mail you send to Gmail users.",
    sourceLabel: "Google: Set up Postmaster Tools",
    sourceUrl: "https://support.google.com/a/answer/9981691",
  },
  {
    question: "Is the score on this page my real reputation?",
    answer:
      "No. The score above is a demo preview with simulated data, not a live lookup. For real numbers, open the Google Postmaster, Microsoft SNDS, Talos, SenderScore and Barracuda links next to each source.",
    sourceLabel: "Google Postmaster Tools",
    sourceUrl: "https://postmaster.google.com",
  },
  {
    question: "Why does Google Postmaster Tools show nothing for my domain?",
    answer:
      "Postmaster Tools does not display information about your email until the domain is verified. You can skip verification during setup, but then no data appears.",
    sourceLabel: "Google: Set up Postmaster Tools",
    sourceUrl: "https://support.google.com/a/answer/9981691",
  },
  {
    question: "Where can I look up the reputation of an IP address or domain?",
    answer:
      "Spamhaus runs a public IP and domain reputation checker. Cisco Talos, SenderScore and Barracuda each publish their own lookup too, linked from the sources above.",
    sourceLabel: "Spamhaus reputation checker",
    sourceUrl: "https://check.spamhaus.org",
  },
];

export function generateSenderReputationFaqJsonLd(): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SENDER_REPUTATION_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
