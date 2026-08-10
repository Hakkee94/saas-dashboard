import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "../ui/utils";

type Accent = "violet" | "emerald" | "indigo" | "amber";

const accentStyles: Record<Accent, string> = {
  violet: "from-violet-200/90 via-violet-50 to-white text-violet-700 ring-violet-200/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_8px_18px_rgba(139,92,246,0.12)]",
  emerald: "from-emerald-200/90 via-emerald-50 to-white text-emerald-700 ring-emerald-200/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_8px_18px_rgba(16,185,129,0.12)]",
  indigo: "from-indigo-200/90 via-indigo-50 to-white text-indigo-700 ring-indigo-200/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_8px_18px_rgba(99,102,241,0.12)]",
  amber: "from-amber-200/90 via-amber-50 to-white text-amber-700 ring-amber-200/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_8px_18px_rgba(245,158,11,0.12)]",
};

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  note: string;
  accent: Accent;
}

export function StatCard({
  label,
  value,
  trend,
  trendDirection,
  note,
  accent,
}: StatCardProps) {
  const TrendIcon = trendDirection === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <article className="ft-panel ft-panel-hover flex h-full flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="ft-eyebrow">{label}</p>
          <p className="mt-3 break-words text-3xl font-semibold leading-[1.2] tracking-tight text-slate-950 [overflow-wrap:anywhere]">
            {value}
          </p>
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ring-1",
            accentStyles[accent],
          )}
        >
          <TrendIcon className="h-5 w-5" />
        </div>
      </div>
      <div className="flex flex-col items-start gap-3 border-t border-slate-100 pt-5">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
            trendDirection === "up"
              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60"
              : "bg-amber-50 text-amber-700 ring-1 ring-amber-200/60",
          )}
        >
          <TrendIcon className="h-3.5 w-3.5" />
          {trend}
        </span>
        <span className="max-w-full text-sm leading-6 text-slate-600 [overflow-wrap:anywhere]">{note}</span>
      </div>
    </article>
  );
}
