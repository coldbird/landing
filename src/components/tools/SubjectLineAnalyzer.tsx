"use client";

import { useState, useCallback } from "react";
import { AlertTriangle, CheckCircle2, Info, Sparkles, XCircle } from "lucide-react";

const SPAM_TRIGGER_WORDS = [
  "free", "winner", "congratulations", "urgent", "act now", "limited time",
  "buy now", "order now", "click here", "cash", "earn money", "no cost",
  "risk free", "guarantee", "no obligation", "double your", "increase your",
  "unlimited", "amazing", "incredible", "unbelievable", "100%", "bonus",
  "lowest price", "best price", "offer", "deal", "discount", "sale",
  "make money", "extra income", "opportunity", "investment", "credit",
  "apply now", "affordable", "bargain", "cheap", "compare", "debt",
  "eliminate", "fortune", "gift", "join", "million", "save big",
  "subscribe", "trial", "weight loss", "work from home", "$$",
  "!!!",
] as const;

const POWER_WORDS = [
  "quick question", "thoughts on", "idea for", "noticed", "saw that",
  "curious", "loved your", "congrats on", "fellow", "mutual connection",
  "re:", "fwd:", "intro:", "[name]", "{{first_name}}",
] as const;

interface AnalysisResult {
  readonly score: number;
  readonly lengthScore: number;
  readonly spamWords: readonly string[];
  readonly powerWords: readonly string[];
  readonly hasPersonalization: boolean;
  readonly capsPercentage: number;
  readonly hasEmoji: boolean;
  readonly wordCount: number;
  readonly charCount: number;
  readonly readingLevel: string;
  readonly suggestions: readonly string[];
}

function analyzeSubjectLine(subject: string): AnalysisResult {
  const trimmed = subject.trim();
  const lower = trimmed.toLowerCase();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const charCount = trimmed.length;

  // Length score (optimal 4-9 words, 30-60 chars)
  let lengthScore = 100;
  if (charCount < 20) lengthScore = 40;
  else if (charCount < 30) lengthScore = 70;
  else if (charCount > 70) lengthScore = 50;
  else if (charCount > 60) lengthScore = 75;
  else if (charCount >= 30 && charCount <= 60) lengthScore = 100;

  // Spam words
  const spamWords = SPAM_TRIGGER_WORDS.filter((word) => lower.includes(word));

  // Power / personalization words
  const powerWords = POWER_WORDS.filter((word) => lower.includes(word));

  // Personalization check
  const hasPersonalization =
    /\{\{.*?\}\}|\[name\]|\[first_name\]|\[company\]/i.test(trimmed) ||
    powerWords.length > 0;

  // Caps percentage
  const letters = trimmed.replace(/[^a-zA-Z]/g, "");
  const upperLetters = letters.replace(/[^A-Z]/g, "");
  const capsPercentage = letters.length > 0 ? (upperLetters.length / letters.length) * 100 : 0;

  // Emoji check
  const emojiRegex = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
  const hasEmoji = emojiRegex.test(trimmed);

  // Reading level (simple approximation based on avg word length)
  const avgWordLen = words.reduce((sum, w) => sum + w.length, 0) / Math.max(wordCount, 1);
  let readingLevel = "Easy";
  if (avgWordLen > 7) readingLevel = "Complex";
  else if (avgWordLen > 5) readingLevel = "Moderate";

  // Calculate overall score
  let score = lengthScore;

  // Spam word penalties
  score -= spamWords.length * 12;

  // Personalization bonus
  if (hasPersonalization) score += 10;

  // Caps penalty
  if (capsPercentage > 50) score -= 25;
  else if (capsPercentage > 30) score -= 10;

  // Emoji slight penalty for cold email
  if (hasEmoji) score -= 5;

  // too short/long major penalty
  if (wordCount < 2) score -= 30;
  if (charCount > 80) score -= 15;

  // Power words bonus
  score += Math.min(powerWords.length * 5, 15);

  score = Math.max(0, Math.min(100, Math.round(score)));

  // Suggestions
  const suggestions: string[] = [];
  if (charCount < 30) suggestions.push("Subject line is short. Aim for 30–60 characters for best open rates.");
  if (charCount > 60) suggestions.push("Subject line is long. Some email clients will truncate it. Aim for under 60 characters.");
  if (spamWords.length > 0) suggestions.push(`Remove spam trigger words: "${spamWords.join('", "')}" — these increase the chance of landing in spam.`);
  if (capsPercentage > 30) suggestions.push("Reduce capitalization. ALL CAPS triggers spam filters and feels aggressive.");
  if (!hasPersonalization) suggestions.push("Add personalization (e.g., {{first_name}} or a specific reference) to increase open rates by 20–30%.");
  if (hasEmoji) suggestions.push("Emojis can hurt cold email deliverability. Consider removing them unless your audience responds well to them.");
  if (wordCount > 10) suggestions.push("Try a shorter version. Subject lines with 4–7 words tend to perform best in cold email.");
  if (lower.startsWith("re:") || lower.startsWith("fwd:")) suggestions.push("Fake RE:/FWD: prefixes may boost opens short-term but damage trust and deliverability long-term.");

  return {
    score,
    lengthScore,
    spamWords,
    powerWords,
    hasPersonalization,
    capsPercentage: Math.round(capsPercentage),
    hasEmoji,
    wordCount,
    charCount,
    readingLevel,
    suggestions,
  };
}

function ScoreBadge({ score }: { readonly score: number }): React.JSX.Element {
  let color = "text-red-600 bg-red-50 border-red-200";
  let label = "Poor";
  if (score >= 80) { color = "text-green-700 bg-green-50 border-green-200"; label = "Excellent"; }
  else if (score >= 60) { color = "text-yellow-700 bg-yellow-50 border-yellow-200"; label = "Good"; }
  else if (score >= 40) { color = "text-orange-600 bg-orange-50 border-orange-200"; label = "Fair"; }

  return (
    <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${color}`}>
      {score >= 60 ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
      {score}/100 — {label}
    </div>
  );
}

export function SubjectLineAnalyzer(): React.JSX.Element {
  const [subject, setSubject] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = useCallback(() => {
    if (subject.trim().length === 0) return;
    setResult(analyzeSubjectLine(subject));
  }, [subject]);

  return (
    <div className="mx-auto max-w-3xl">
      {/* Input */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <label htmlFor="subject-input" className="mb-2 block text-sm font-medium text-text-primary">
          Paste your subject line
        </label>
        <div className="flex gap-3">
          <input
            id="subject-input"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
            placeholder='e.g., "Quick question about your outbound strategy"'
            className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            maxLength={200}
          />
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={subject.trim().length === 0}
            className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles size={16} className="mr-1.5 inline-block" />
            Analyze
          </button>
        </div>
        <p className="mt-2 text-xs text-text-muted">
          {subject.length}/200 characters · Press Enter to analyze
        </p>
      </div>

      {/* Results */}
      {result && (
        <div className="mt-6 space-y-4">
          {/* Score */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-text-primary">Deliverability Score</h3>
                <p className="text-sm text-text-secondary">
                  How likely this subject line is to land in the inbox
                </p>
              </div>
              <ScoreBadge score={result.score} />
            </div>

            {/* Score Bar */}
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${result.score}%`,
                  backgroundColor:
                    result.score >= 80
                      ? "#22c55e"
                      : result.score >= 60
                        ? "#eab308"
                        : result.score >= 40
                          ? "#f97316"
                          : "#ef4444",
                }}
              />
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <MetricCard
              label="Characters"
              value={`${result.charCount}`}
              detail={result.charCount >= 30 && result.charCount <= 60 ? "Optimal range" : "30–60 is ideal"}
              good={result.charCount >= 30 && result.charCount <= 60}
            />
            <MetricCard
              label="Words"
              value={`${result.wordCount}`}
              detail={result.wordCount >= 4 && result.wordCount <= 9 ? "Good length" : "4–9 words ideal"}
              good={result.wordCount >= 4 && result.wordCount <= 9}
            />
            <MetricCard
              label="Reading Level"
              value={result.readingLevel}
              detail="Simpler = better for cold email"
              good={result.readingLevel === "Easy"}
            />
            <MetricCard
              label="Caps Usage"
              value={`${result.capsPercentage}%`}
              detail={result.capsPercentage > 30 ? "Too high — triggers spam" : "Acceptable level"}
              good={result.capsPercentage <= 30}
            />
            <MetricCard
              label="Personalization"
              value={result.hasPersonalization ? "Detected" : "None"}
              detail={result.hasPersonalization ? "Great for open rates" : "Add {{first_name}} etc."}
              good={result.hasPersonalization}
            />
            <MetricCard
              label="Emoji"
              value={result.hasEmoji ? "Contains emoji" : "No emoji"}
              detail={result.hasEmoji ? "May hurt deliverability" : "Good for cold email"}
              good={!result.hasEmoji}
            />
          </div>

          {/* Spam Words */}
          {result.spamWords.length > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-red-700">
                <XCircle size={18} />
                <h4 className="font-semibold">Spam Trigger Words Detected</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.spamWords.map((word) => (
                  <span
                    key={word}
                    className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Power Words */}
          {result.powerWords.length > 0 && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-green-700">
                <CheckCircle2 size={18} />
                <h4 className="font-semibold">Power Words Detected</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.powerWords.map((word) => (
                  <span
                    key={word}
                    className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {result.suggestions.length > 0 && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-text-primary">
                <Info size={18} className="text-brand" />
                <h4 className="font-semibold">Improvement Suggestions</h4>
              </div>
              <ul className="space-y-2">
                {result.suggestions.map((suggestion, i) => (
                  <li key={i} className="flex gap-2 text-sm text-text-secondary">
                    <span className="mt-0.5 shrink-0 text-brand">→</span>
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function MetricCard({
  label,
  value,
  detail,
  good,
}: {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly good: boolean;
}): React.JSX.Element {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
        {label}
      </p>
      <p
        className={`mt-1 text-xl font-bold ${good ? "text-green-600" : "text-orange-500"}`}
      >
        {value}
      </p>
      <p className="mt-0.5 text-xs text-text-secondary">{detail}</p>
    </div>
  );
}
