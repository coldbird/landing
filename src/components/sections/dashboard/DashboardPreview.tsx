/** Full-size dashboard table preview shown in the Dashboard section. */
export function DashboardPreview(): React.JSX.Element {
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
          sequencer.coldbirds.com/dashboard
        </div>
      </div>

      {/* Sidebar + Table area */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-48 shrink-0 border-r border-surface bg-surface/50 p-4 md:block">
          <div className="space-y-3">
            {["Dashboard", "Mailboxes", "Domains", "Analytics", "Billing", "Settings"].map(
              (item, i) => (
                <div
                  key={item}
                  className={`rounded-lg px-3 py-2 text-xs font-medium ${
                    i === 0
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

        {/* Main content area */}
        <div className="flex-1 p-4 sm:p-6">
          {/* Metric chips */}
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Active Domains", value: "12" },
              { label: "Mailboxes", value: "1,363" },
              { label: "Emails Today", value: "24,891" },
              { label: "Delivery Rate", value: "95.2%" },
            ].map((chip) => (
              <div
                key={chip.label}
                className="rounded-xl border border-surface bg-surface/50 p-3 text-center"
              >
                <p className="text-lg font-bold text-text-primary">{chip.value}</p>
                <p className="text-[10px] text-text-muted">{chip.label}</p>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-xl border border-surface">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-surface bg-surface/50">
                  <th className="px-4 py-3 font-semibold text-text-secondary">Mailbox</th>
                  <th className="px-4 py-3 font-semibold text-text-secondary">Status</th>
                  <th className="px-4 py-3 font-semibold text-text-secondary">Emails Sent</th>
                  <th className="px-4 py-3 font-semibold text-text-secondary">Delivery</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { email: "team@acme.com", status: "Active", sent: "12,450", rate: "96.2%" },
                  { email: "outreach@beta.io", status: "Active", sent: "8,291", rate: "94.8%" },
                  { email: "sales@gamma.co", status: "Warming", sent: "3,102", rate: "91.3%" },
                  { email: "hello@delta.dev", status: "Active", sent: "6,048", rate: "97.1%" },
                ].map((row) => (
                  <tr key={row.email} className="border-b border-surface last:border-0 hover:bg-surface/30">
                    <td className="px-4 py-3 font-medium text-text-primary">{row.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          row.status === "Active"
                            ? "bg-brand-accent/10 text-brand-accent"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-text-secondary">{row.sent}</td>
                    <td className="px-4 py-3 font-medium text-brand-accent">{row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center gap-2 border-t border-surface py-4">
        <span className="h-2.5 w-2.5 rounded-full bg-brand" />
        <span className="h-2.5 w-2.5 rounded-full bg-surface-alt" />
        <span className="h-2.5 w-2.5 rounded-full bg-surface-alt" />
      </div>
    </div>
  );
}
