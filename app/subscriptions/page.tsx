export default function SubscriptionsPage() {
  const subscriptions = [
    {
      id: 1,
      url: "https://abc-company.com/webhook",
      events: ["contact.created"],
      status: "Active",
    },
    {
      id: 2,
      url: "https://crm-demo.com/webhook",
      events: ["contact.created", "contact.deleted"],
      status: "Active",
    },
    {
      id: 3,
      url: "https://test-api.com/webhook",
      events: ["contact.deleted"],
      status: "Inactive",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FB] p-10">
      <div className="mb-10">
        <h1 className="text-5xl font-semibold tracking-[-0.04em] text-slate-950">
          Subscriptions
        </h1>

        <p className="mt-3 text-[15px] font-medium text-slate-600">
          Manage webhook endpoints and event subscriptions.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Webhook URL
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Events
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {subscriptions.map((sub) => (
              <tr
                key={sub.id}
                className="border-b border-slate-100 transition hover:bg-slate-50"
              >
                <td className="px-6 py-5 font-medium text-slate-800">
                  {sub.url}
                </td>

                <td className="px-6 py-5">
                  <div className="flex flex-wrap gap-2">
                    {sub.events.map((event) => (
                      <span
                        key={event}
                        className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                      >
                        {event}
                      </span>
                    ))}
                  </div>
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      sub.status === "Active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {sub.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
