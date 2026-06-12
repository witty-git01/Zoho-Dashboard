import SubscriptionForm from "@/components/SubscriptionForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F4F7FB] p-10">
      <div className="mb-10">
        <h1 className="text-5xl font-semibold tracking-[-0.04em] text-slate-950">
          Workspace
        </h1>

        <p className="mt-3 text-[15px] font-medium text-slate-600">
          Monitor subscriptions, events and webhook activity.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Subscribers
          </h3>

          <p className="mt-4 text-5xl font-semibold tracking-tight text-indigo-700">
            128
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Events
          </h3>

          <p className="mt-4 text-5xl font-semibold tracking-tight text-sky-700">
            450
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Delivered
          </h3>

          <p className="mt-4 text-5xl font-semibold tracking-tight text-emerald-700">
            438
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Failed
          </h3>

          <p className="mt-4 text-5xl font-semibold tracking-tight text-amber-700">
            12
          </p>
        </div>
      </div>

      <SubscriptionForm />
    </div>
  );
}
