import { Bell, Command, Menu, Search } from "lucide-react";
import { currentUser } from "../data/flowtrack";

export function TopBar({
  title,
  onOpenSidebar,
}: {
  title: string;
  onOpenSidebar: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-white/70 backdrop-blur-xl">
      <div className="flex min-h-20 flex-wrap items-start justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 lg:hidden"
            onClick={onOpenSidebar}
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0 max-w-[28rem] flex-1">
            <p className="text-sm leading-6 font-medium text-slate-400">Workspace</p>
            <h1 className="max-w-full break-words text-2xl font-semibold leading-[1.22] tracking-tight text-slate-950 [overflow-wrap:anywhere]">
              {title}
            </h1>
          </div>
        </div>

        <div className="hidden min-w-0 flex-1 justify-center md:flex">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className="ft-input w-full pl-11 pr-16" placeholder="Search tasks, reports, or teammates" />
            <span className="absolute right-3 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-400">
              <Command className="h-3 w-3" />
              K
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-start gap-2 sm:gap-3">
          <button className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-violet-200 hover:text-violet-700">
            <Bell className="h-5 w-5" />
            <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-violet-500 ring-2 ring-white" />
          </button>

          <button className="flex max-w-[18rem] items-start gap-3 rounded-2xl border border-slate-200 bg-white px-2.5 py-2 shadow-sm transition hover:border-violet-200 hover:bg-violet-50/60">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(99,102,241,0.2)]">
              {currentUser.initials}
            </div>
            <div className="hidden min-w-0 text-left sm:block">
              <p className="break-words text-sm leading-5 font-semibold text-slate-900 [overflow-wrap:anywhere]">
                {currentUser.name}
              </p>
              <p className="break-words text-xs leading-5 text-slate-500 [overflow-wrap:anywhere]">
                {currentUser.role} · {currentUser.plan}
              </p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}