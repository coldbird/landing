/** Domain analytics dashboard view with heatmaps and warmup performance. */
export function DomainAnalyticsPreview(): React.JSX.Element {
  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-surface-alt bg-white shadow-xl">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-surface px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-400" />
        </div>
        <div className="mx-4 flex-1 rounded-full bg-surface px-4 py-1.5 text-xs text-text-muted">
          sequencer.coldbirds.com/analytics
        </div>
      </div>

      {/* Sidebar + Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-48 shrink-0 border-r border-surface bg-surface/50 p-4 md:block">
          <div className="space-y-3">
            {["Dashboard", "Mailboxes", "Domains", "Analytics", "Billing", "Settings"].map(
              (item, i) => (
                <div
                  key={item}
                  className={`rounded-lg px-3 py-2 text-xs font-medium ${
                    i === 3
                      ? "bg-brand text-white"
                      : "text-text-secondary hover:bg-surface"
                  }`}
                >
                  {item}
                </div>
              ),
            )}
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 p-4 sm:p-6">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-sm font-bold text-text-primary">Domain Health — Last 90 Days</h3>
            <span className="rounded-full bg-green-100 px-3 py-1 text-[10px] font-semibold text-green-700">All Healthy</span>
          </div>

          {/* Heatmap-style grid */}
          <div className="mb-8">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-wide text-text-muted">Warmup Performance Heatmap</p>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: 28 }, (_, i) => {
                const intensity = [
                  "bg-green-200", "bg-green-300", "bg-green-400", "bg-green-500",
                  "bg-green-300", "bg-green-400", "bg-green-500", "bg-green-400",
                ][i % 8];
                return (
                  <div
                    key={i}
                    className={`h-8 rounded-sm ${intensity}`}
                    title={`Week ${Math.floor(i / 7) + 1}, Day ${(i % 7) + 1}`}
                  />
                );
              })}
            </div>
            <div className="mt-2 flex items-center gap-2 text-[9px] text-text-muted">
              <span>Low</span>
              <div className="flex gap-0.5">
                <span className="h-3 w-3 rounded-sm bg-green-200" />
                <span className="h-3 w-3 rounded-sm bg-green-300" />
                <span className="h-3 w-3 rounded-sm bg-green-400" />
                <span className="h-3 w-3 rounded-sm bg-green-500" />
              </div>
              <span>High</span>
            </div>
          </div>

          {/* Domain table */}
          <div className="overflow-x-auto rounded-xl border border-surface">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-surface bg-surface/50">
                  <th className="px-4 py-3 font-semibold text-text-secondary">Domain</th>
                  <th className="px-4 py-3 font-semibold text-text-secondary">Health</th>
                  <th className="px-4 py-3 font-semibold text-text-secondary">Warmup Score</th>
                  <th className="px-4 py-3 font-semibold text-text-secondary">Inbox Rate</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { domain: "acme-outreach.com", health: "Excellent", score: "98%", inbox: "96.2%" },
                  { domain: "beta-sales.io", health: "Good", score: "91%", inbox: "94.8%" },
                  { domain: "gamma-reach.co", health: "Warming", score: "72%", inbox: "88.1%" },
                  { domain: "delta-mail.dev", health: "Excellent", score: "95%", inbox: "97.1%" },
                ].map((row) => (
                  <tr key={row.domain} className="border-b border-surface last:border-0 hover:bg-surface/30">
                    <td className="px-4 py-3 font-medium text-text-primary">{row.domain}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          row.health === "Excellent"
                            ? "bg-green-100 text-green-700"
                            : row.health === "Good"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {row.health}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-text-secondary">{row.score}</td>
                    <td className="px-4 py-3 font-medium text-brand-accent">{row.inbox}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
