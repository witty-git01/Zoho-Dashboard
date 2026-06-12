"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex min-h-screen w-72 flex-col border-r border-slate-800 bg-[#0F172A]">
      <div className="px-8 pt-10 pb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 font-bold text-white">
            Z
          </div>

          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white">
              Zoho
            </h1>

            <p className="text-xs text-slate-400">Automation Platform</p>
          </div>
        </div>
      </div>

      <nav className="px-4">
        <div className="mb-2 px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Navigation
        </div>

        <div className="space-y-2">
          <Link
            href="/"
            className={`block w-full rounded-2xl px-4 py-3 text-left transition-all duration-200 ease-out ${
              pathname === "/"
                ? "border border-indigo-500/20 bg-gradient-to-r from-indigo-500/15 to-sky-500/10 text-indigo-300 shadow-sm"
                : "text-slate-400 hover:translate-x-1 hover:bg-white/5 hover:text-white"
            }`}
          >
            Dashboard
          </Link>

          <Link
            href="/subscriptions"
            className={`block w-full rounded-2xl px-4 py-3 text-left transition-all duration-200 ease-out ${
              pathname === "/subscriptions"
                ? "border border-indigo-500/20 bg-gradient-to-r from-indigo-500/15 to-sky-500/10 text-indigo-300 shadow-sm"
                : "text-slate-400 hover:translate-x-1 hover:bg-white/5 hover:text-white"
            }`}
          >
            Subscriptions
          </Link>

          <Link
            href="/events"
            className={`block w-full rounded-2xl px-4 py-3 text-left transition-all duration-200 ease-out ${
              pathname === "/events"
                ? "border border-indigo-500/20 bg-gradient-to-r from-indigo-500/15 to-sky-500/10 text-indigo-300 shadow-sm"
                : "text-slate-400 hover:translate-x-1 hover:bg-white/5 hover:text-white"
            }`}
          >
            Event Logs
          </Link>
        </div>
      </nav>

      <div className="mt-10 px-4">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Status
          </p>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]"></div>

            <span className="text-sm font-medium text-emerald-400">Online</span>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            All services are running normally.
          </p>
        </div>
      </div>
    </aside>
  );
}
