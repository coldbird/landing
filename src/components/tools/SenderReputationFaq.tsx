import { SENDER_REPUTATION_FAQ } from "@/config/sender-reputation-faq";

export function SenderReputationFaq(): React.JSX.Element {
  return (
    <section aria-labelledby="reputation-faq-heading" className="mx-auto mt-12 max-w-3xl">
      <h2
        id="reputation-faq-heading"
        className="mb-6 text-xl font-bold text-text-primary sm:text-2xl"
      >
        Checking domain and IP reputation: common questions
      </h2>
      <dl className="space-y-4">
        {SENDER_REPUTATION_FAQ.map((item) => (
          <div
            key={item.question}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <dt className="text-base font-semibold text-text-primary">{item.question}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-text-secondary">
              {item.answer}{" "}
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap font-medium text-brand hover:text-brand-dark"
              >
                Source: {item.sourceLabel}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
