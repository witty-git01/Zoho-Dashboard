export default function EventLogsPage() {
  const logs = [
    {
      id: 1,
      timestamp: "11 Jun 2026, 09:15 PM",
      event: "contact.created",
      status: "Success",
    },
    {
      id: 2,
      timestamp: "11 Jun 2026, 09:17 PM",
      event: "contact.deleted",
      status: "Success",
    },
    {
      id: 3,
      timestamp: "11 Jun 2026, 09:20 PM",
      event: "contact.created",
      status: "Failed",
    },
    {
      id: 4,
      timestamp: "11 Jun 2026, 09:25 PM",
      event: "contact.created",
      status: "Success",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FB] p-10">
      <div className="mb-10">
        <h1 className="text-5xl font-semibold tracking-[-0.04em] text-slate-950">
          Event Logs
        </h1>

        <p className="mt-3 text-[15px] font-medium text-slate-600">
          Track webhook deliveries and event activity.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Timestamp
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Event
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log) => (
              <tr
                key={log.id}
                className="border-b border-slate-100 transition hover:bg-slate-50"
              >
                <td className="px-6 py-5 font-medium text-slate-700">
                  {log.timestamp}
                </td>

                <td className="px-6 py-5">
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                    {log.event}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      log.status === "Success"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {log.status}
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
