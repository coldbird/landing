/** Reply management dashboard view showing unified inbox. */
export function ReplyManagementPreview(): React.JSX.Element {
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
          sequencer.coldbirds.com/replies
        </div>
      </div>

      {/* Sidebar + Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-48 shrink-0 border-r border-surface bg-surface/50 p-4 md:block">
          <div className="space-y-3">
            {["Dashboard", "Mailboxes", "Domains", "Analytics", "Replies", "Calendar"].map(
              (item, i) => (
                <div
                  key={item}
                  className={`rounded-lg px-3 py-2 text-xs font-medium ${
                    i === 4
                      ? "bg-brand text-white"
                      : "text-text-secondary hover:bg-surface"
                  }`}
                >
                  {item}
                </div>
              ),
            )}
          </div>

          {/* Folder navigation */}
          <div className="mt-6 border-t border-surface pt-4">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-text-muted">Folders</p>
            <div className="space-y-2">
              {[
                { name: "All Replies", count: 47 },
                { name: "Interested", count: 12 },
                { name: "Meeting Booked", count: 8 },
                { name: "Not Interested", count: 15 },
                { name: "Out of Office", count: 12 },
              ].map((folder) => (
                <div key={folder.name} className="flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-text-secondary hover:bg-surface">
                  <span>{folder.name}</span>
                  <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-medium">{folder.count}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main content — Email list */}
        <div className="flex-1 p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold text-text-primary">Unified Replies — All Mailboxes</h3>
            <span className="rounded-full bg-brand/10 px-3 py-1 text-[10px] font-semibold text-brand">47 new</span>
          </div>

          {/* Email threads */}
          <div className="space-y-2">
            {[
              {
                from: "Sarah K. — VP Sales, TechCorp",
                mailbox: "team@acme.com",
                preview: "Hi! We'd love to set up a demo. Can we do Tuesday at 2pm?",
                time: "2m ago",
                tag: "Interested",
                tagColor: "bg-green-100 text-green-700",
              },
              {
                from: "Dave L. — Director, GrowthHQ",
                mailbox: "outreach@beta.io",
                preview: "Thanks for reaching out. We're evaluating solutions right now. Send me your pricing?",
                time: "18m ago",
                tag: "Interested",
                tagColor: "bg-green-100 text-green-700",
              },
              {
                from: "Maria C. — Head of Rev Ops",
                mailbox: "sales@gamma.co",
                preview: "I'm out of office until March 3rd. I'll follow up when I'm back.",
                time: "1h ago",
                tag: "OOO",
                tagColor: "bg-yellow-100 text-yellow-700",
              },
              {
                from: "James T. — Marketing, StartupCo",
                mailbox: "hello@delta.dev",
                preview: "Not the right fit for us right now, but I'll keep you in mind.",
                time: "3h ago",
                tag: "Not Now",
                tagColor: "bg-gray-100 text-gray-600",
              },
              {
                from: "Aisha P. — SDR Lead, SaaSly",
                mailbox: "team@acme.com",
                preview: "This looks great. Let me loop in our CEO for the call. When works for you?",
                time: "4h ago",
                tag: "Meeting",
                tagColor: "bg-blue-100 text-blue-700",
              },
            ].map((email) => (
              <div
                key={email.from}
                className="flex items-start gap-4 rounded-xl border border-surface p-4 transition-colors hover:bg-surface/30"
              >
                {/* Avatar */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                  {email.from.charAt(0)}
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-xs font-semibold text-text-primary">{email.from}</p>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${email.tagColor}`}>
                      {email.tag}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[10px] text-text-muted">via {email.mailbox}</p>
                  <p className="mt-1 truncate text-xs text-text-secondary">{email.preview}</p>
                </div>

                {/* Time */}
                <span className="shrink-0 text-[10px] text-text-muted">{email.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
