import { NavLink } from "react-router";
import {
  LayoutDashboard,
  CheckSquare,
  BarChart3,
  Settings,
  Zap,
  X,
} from "lucide-react";
import { currentUser, sidebarItems } from "../data/flowtrack";
import { cn } from "./ui/utils";

const iconMap = {
  overview: LayoutDashboard,
  tasks: CheckSquare,
  analytics: BarChart3,
  settings: Settings,
};

export function Sidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm transition lg:hidden",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-4 left-4 z-50 flex w-[272px] flex-col rounded-[28px] border border-white/70 bg-white/90 p-4 shadow-[0_14px_32px_rgba(15,23,42,0.08),0_28px_60px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-transform duration-300 lg:left-4 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-[120%]",
        )}
      >
        <div className="flex items-start justify-between gap-3 px-2 pt-2">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-[0_10px_24px_rgba(109,40,217,0.28)]">
              <Zap className="h-5 w-5 text-white" strokeWidth={2.1} />
            </div>
            <div className="min-w-0">
              <p className="break-words text-lg font-semibold leading-[1.25] tracking-tight text-slate-950 [overflow-wrap:anywhere]">
                FlowTrack
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-500">Productivity dashboard</p>
            </div>
          </div>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl text-slate-500 transition hover:bg-slate-100 lg:hidden"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-10 px-2">
          <p className="ft-eyebrow">Workspace</p>
        </div>

        <nav className="mt-4 flex-1 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition duration-200",
                    isActive
                      ? "bg-gradient-to-r from-slate-950 to-slate-900 text-white shadow-[0_10px_22px_rgba(15,23,42,0.14),0_0_0_1px_rgba(139,92,246,0.08)]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-950 hover:shadow-[inset_0_0_0_1px_rgba(226,232,240,0.8)]",
                  )
                }
                onClick={onClose}
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-2xl transition duration-200",
                        isActive
                          ? "bg-white/12 text-violet-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                          : "bg-slate-100 text-slate-500 group-hover:bg-violet-50 group-hover:text-violet-700",
                      )}
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                    </span>
                    <span className="min-w-0 break-words leading-6 [overflow-wrap:anywhere]">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="ft-panel mt-6 rounded-[24px] bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-[0_20px_40px_rgba(109,40,217,0.28)]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-100">
                {currentUser.plan}
              </p>
              <h3 className="mt-2 break-words text-lg font-semibold leading-[1.25] tracking-tight [overflow-wrap:anywhere]">
                Upgrade for unlimited projects
              </h3>
            </div>
            <span className="shrink-0 rounded-full bg-white/14 px-2.5 py-1 text-xs font-semibold">3/10 used</span>
          </div>
          <div className="mt-4 h-2 rounded-full bg-white/15">
            <div className="h-full w-[32%] rounded-full bg-white" />
          </div>
          <p className="mt-3 text-sm leading-6 text-violet-100">
            Unlock custom reports, deeper analytics, and team seats.
          </p>
          <button className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50">
            Upgrade Plan
          </button>
        </div>
      </aside>
    </>
  );
}