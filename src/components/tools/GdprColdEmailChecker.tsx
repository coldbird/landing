"use client";

import { useState } from "react";
import { ShieldQuestion, ChevronRight, ChevronLeft, CheckCircle2, XCircle, AlertTriangle, RotateCcw, Scale } from "lucide-react";

interface Question {
  id: string;
  text: string;
  description: string;
  options: { label: string; value: string; weight: number }[];
  gdprArticle: string;
}

interface Answer {
  questionId: string;
  value: string;
  weight: number;
}

const QUESTIONS: Question[] = [
  {
    id: "recipient_location",
    text: "Where are your email recipients located?",
    description: "GDPR applies to individuals within the EU/EEA regardless of your company location.",
    options: [
      { label: "Only outside the EU/EEA", value: "outside_eu", weight: 10 },
      { label: "Mix of EU and non-EU", value: "mixed", weight: 5 },
      { label: "Primarily within the EU/EEA", value: "eu", weight: 0 },
    ],
    gdprArticle: "Art. 3 — Territorial Scope",
  },
  {
    id: "recipient_type",
    text: "Who are you emailing?",
    description: "B2B cold email to business addresses has different legal treatment than B2C in many EU jurisdictions.",
    options: [
      { label: "Business professionals at their work email (B2B)", value: "b2b", weight: 10 },
      { label: "Sole traders / freelancers at personal email", value: "sole_trader", weight: 3 },
      { label: "Consumers at personal email (B2C)", value: "b2c", weight: 0 },
    ],
    gdprArticle: "Art. 6(1)(f) — Legitimate Interest + ePrivacy Directive Art. 13",
  },
  {
    id: "data_source",
    text: "Where did you obtain the email addresses?",
    description: "The source of your data affects whether processing is lawful under GDPR.",
    options: [
      { label: "Publicly available business directories / LinkedIn (professional context)", value: "public_business", weight: 10 },
      { label: "Purchased from a compliant data broker", value: "data_broker", weight: 5 },
      { label: "Scraped from websites or unknown sources", value: "scraped", weight: 0 },
    ],
    gdprArticle: "Art. 14 — Information to be provided (data not obtained from subject)",
  },
  {
    id: "legitimate_interest",
    text: "Do you have a documented Legitimate Interest Assessment (LIA)?",
    description: "Art. 6(1)(f) requires you to balance your interest against the individual's rights.",
    options: [
      { label: "Yes — we have a written LIA on file", value: "yes_lia", weight: 10 },
      { label: "No, but we can articulate a clear business reason", value: "partial", weight: 5 },
      { label: "No — we just send to everyone", value: "no_lia", weight: 0 },
    ],
    gdprArticle: "Art. 6(1)(f) — Legitimate Interest",
  },
  {
    id: "relevance",
    text: "How relevant is your email to the recipient's role or industry?",
    description: "Higher relevance strengthens your legitimate interest argument.",
    options: [
      { label: "Directly relevant to their job function / published interests", value: "high", weight: 10 },
      { label: "Generally relevant to their industry", value: "medium", weight: 6 },
      { label: "Generic — same email to everyone", value: "low", weight: 0 },
    ],
    gdprArticle: "Art. 6(1)(f) — Balancing Test",
  },
  {
    id: "optout",
    text: "Does every email include a clear opt-out / unsubscribe mechanism?",
    description: "All marketing and prospecting emails must provide an easy way to opt out.",
    options: [
      { label: "Yes — one-click unsubscribe in every email", value: "one_click", weight: 10 },
      { label: "Yes — reply-to opt-out", value: "reply_optout", weight: 7 },
      { label: "No unsubscribe option", value: "none", weight: 0 },
    ],
    gdprArticle: "ePrivacy Directive Art. 13(1) + GDPR Art. 21 — Right to Object",
  },
  {
    id: "identity_disclosure",
    text: "Does your email clearly identify who you are?",
    description: "You must disclose your identity and contact details in every email.",
    options: [
      { label: "Yes — company name, physical address, and contact info included", value: "full", weight: 10 },
      { label: "Partial — name and company but no address", value: "partial", weight: 5 },
      { label: "No — the sender identity is obscured", value: "none", weight: 0 },
    ],
    gdprArticle: "Art. 13/14 — Transparency + ePrivacy Art. 13",
  },
  {
    id: "data_retention",
    text: "Do you have a data retention / deletion policy for prospect data?",
    description: "You cannot store personal data indefinitely. There must be a defined retention period.",
    options: [
      { label: "Yes — we delete contacts who don't engage within a set period", value: "yes", weight: 10 },
      { label: "We suppress opt-outs but keep data indefinitely", value: "partial", weight: 3 },
      { label: "No policy — we keep everything forever", value: "no", weight: 0 },
    ],
    gdprArticle: "Art. 5(1)(e) — Storage Limitation",
  },
  {
    id: "dpo_or_privacy_policy",
    text: "Does your company have a published privacy policy covering outbound prospecting?",
    description: "If you process EU personal data, you need a GDPR-compliant privacy policy.",
    options: [
      { label: "Yes — privacy policy covers cold outreach and data subject rights", value: "yes", weight: 10 },
      { label: "We have a privacy policy but it doesn't mention prospecting", value: "partial", weight: 4 },
      { label: "No privacy policy", value: "no", weight: 0 },
    ],
    gdprArticle: "Art. 13/14 — Right to be Informed",
  },
  {
    id: "data_transfer",
    text: "Is prospect data transferred outside the EU/EEA?",
    description: "Transferring personal data outside the EEA requires safeguards (SCCs, adequacy decision).",
    options: [
      { label: "No — all data stays within the EU/EEA", value: "no_transfer", weight: 10 },
      { label: "Yes — but with Standard Contractual Clauses (SCCs) or adequacy decision", value: "with_safeguards", weight: 7 },
      { label: "Yes — with no safeguards in place", value: "no_safeguards", weight: 0 },
    ],
    gdprArticle: "Art. 44-49 — International Transfers",
  },
  {
    id: "suppression",
    text: "Do you honour opt-out requests within 30 days and maintain a suppression list?",
    description: "GDPR requires prompt action on data subject requests.",
    options: [
      { label: "Yes — within 72 hours, suppression list prevents re-contact", value: "fast", weight: 10 },
      { label: "Yes — within 30 days", value: "compliant", weight: 7 },
      { label: "No — opt-outs are ignored or delayed", value: "no", weight: 0 },
    ],
    gdprArticle: "Art. 21 — Right to Object + Art. 12(3) — Response Timeframe",
  },
  {
    id: "volume",
    text: "How many cold emails do you send per day per domain?",
    description: "Mass unsolicited emailing can trigger regulatory attention even if individual emails are compliant.",
    options: [
      { label: "Under 50/day — targeted outreach", value: "low", weight: 10 },
      { label: "50-200/day — moderate volume", value: "medium", weight: 6 },
      { label: "200+/day — high volume blast", value: "high", weight: 2 },
    ],
    gdprArticle: "Art. 5(1)(c) — Data Minimisation (contextual)",
  },
];

function getVerdict(score: number, maxScore: number): { label: string; color: string; icon: React.ReactNode; description: string } {
  const pct = (score / maxScore) * 100;
  if (pct >= 80) {
    return {
      label: "Likely Compliant",
      color: "text-green-600",
      icon: <CheckCircle2 size={28} className="text-green-500" />,
      description: "Your cold email practices appear to align with GDPR requirements. Maintain documentation and keep monitoring regulatory updates.",
    };
  }
  if (pct >= 55) {
    return {
      label: "Partially Compliant — Action Needed",
      color: "text-yellow-600",
      icon: <AlertTriangle size={28} className="text-yellow-500" />,
      description: "You have some GDPR-compliant practices in place, but there are gaps that could expose you to complaints or enforcement action. Address the flagged areas.",
    };
  }
  return {
    label: "High Risk — Non-Compliant",
    color: "text-red-600",
    icon: <XCircle size={28} className="text-red-500" />,
    description: "Your cold email practices have significant GDPR compliance gaps. You risk fines up to 4% of annual turnover or EUR 20M. Consult a data protection specialist before continuing.",
  };
}

export function GdprColdEmailChecker(): React.JSX.Element {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showResults, setShowResults] = useState(false);

  const currentQ = QUESTIONS[step];
  const maxScore = QUESTIONS.length * 10;
  const totalScore = answers.reduce((sum, a) => sum + a.weight, 0);

  const handleAnswer = (optValue: string, weight: number): void => {
    const newAnswers = answers.filter((a) => a.questionId !== currentQ.id);
    newAnswers.push({ questionId: currentQ.id, value: optValue, weight });
    setAnswers(newAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setShowResults(true);
    }
  };

  const selectedForCurrent = answers.find((a) => a.questionId === currentQ?.id)?.value;

  const reset = (): void => {
    setStep(0);
    setAnswers([]);
    setShowResults(false);
  };

  if (showResults) {
    const verdict = getVerdict(totalScore, maxScore);
    return (
      <div className="mx-auto max-w-3xl">
        {/* Score */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="mb-3 flex justify-center">{verdict.icon}</div>
          <h3 className={`text-2xl font-bold ${verdict.color}`}>{verdict.label}</h3>
          <p className="mt-2 text-sm text-text-secondary">{verdict.description}</p>
          <div className="mx-auto mt-4 h-3 max-w-xs overflow-hidden rounded-full bg-gray-200">
            <div
              className={`h-full rounded-full transition-all ${
                totalScore / maxScore >= 0.8 ? "bg-green-500" :
                totalScore / maxScore >= 0.55 ? "bg-yellow-500" : "bg-red-500"
              }`}
              style={{ width: `${(totalScore / maxScore) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-sm font-medium text-text-primary">{totalScore} / {maxScore} points</p>
        </div>

        {/* Per-question breakdown */}
        <div className="mb-6 space-y-3">
          <h3 className="text-lg font-semibold text-text-primary">Detail Breakdown</h3>
          {QUESTIONS.map((q) => {
            const ans = answers.find((a) => a.questionId === q.id);
            const chosen = q.options.find((o) => o.value === ans?.value);
            const weight = ans?.weight ?? 0;
            const status = weight >= 8 ? "pass" : weight >= 4 ? "warn" : "fail";
            return (
              <div key={q.id} className={`rounded-xl border p-4 ${
                status === "pass" ? "border-green-200 bg-green-50/50" :
                status === "warn" ? "border-yellow-200 bg-yellow-50/50" :
                "border-red-200 bg-red-50/50"}`}
              >
                <div className="flex items-start gap-2.5">
                  {status === "pass" ? <CheckCircle2 size={16} className="mt-0.5 text-green-500" /> :
                   status === "warn" ? <AlertTriangle size={16} className="mt-0.5 text-yellow-500" /> :
                   <XCircle size={16} className="mt-0.5 text-red-500" />}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">{q.text}</p>
                    <p className="mt-0.5 text-xs text-text-muted">Your answer: {chosen?.label ?? "—"}</p>
                    <p className="mt-1 text-xs text-text-muted"><Scale size={10} className="mr-0.5 inline" /> {q.gdprArticle}</p>
                  </div>
                  <span className="text-sm font-semibold text-text-primary">{weight}/10</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs text-text-muted">
          <strong>Disclaimer:</strong> This tool provides general guidance only and does not constitute legal
          advice. GDPR compliance depends on your specific circumstances, jurisdiction, and the latest
          regulatory guidance. Consult a qualified data protection lawyer for a formal assessment.
        </div>

        <div className="flex justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-2 text-sm font-medium text-text-secondary hover:bg-gray-50"
          >
            <RotateCcw size={14} /> Start Over
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs text-text-muted">
          <span>Question {step + 1} of {QUESTIONS.length}</span>
          <span>{Math.round(((step) / QUESTIONS.length) * 100)}% complete</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-brand transition-all"
            style={{ width: `${((step) / QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      {currentQ && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-1 flex items-center gap-2 text-xs text-brand">
            <ShieldQuestion size={14} />
            <span>{currentQ.gdprArticle}</span>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-text-primary">{currentQ.text}</h3>
          <p className="mb-5 text-sm text-text-secondary">{currentQ.description}</p>

          <div className="space-y-2.5">
            {currentQ.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleAnswer(opt.value, opt.weight)}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  selectedForCurrent === opt.value
                    ? "border-brand bg-brand/5 text-brand font-medium"
                    : "border-gray-200 text-text-primary hover:border-brand/50 hover:bg-gray-50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-text-primary disabled:opacity-30"
            >
              <ChevronLeft size={14} /> Back
            </button>
            {selectedForCurrent && step < QUESTIONS.length - 1 && (
              <button
                onClick={() => setStep(step + 1)}
                className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-brand-dark"
              >
                Next <ChevronRight size={14} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
