import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface KPICardProps {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: LucideIcon;
  accent?: string;
  accentLight?: string;
}

export function KPICard({
  label,
  value,
  trend,
  trendUp,
  icon: Icon,
  accent = "#7c3aed",
  accentLight = "#f5f3ff",
}: KPICardProps) {
  return (
    <div
      className="relative rounded-[11px] p-[1px] group cursor-default overflow-hidden"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(255,255,255,0.7))",
        boxShadow:
          "0 0 0 0.5px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.04), 0 3px 10px rgba(0,0,0,0.025), 0 8px 20px rgba(0,0,0,0.015)",
        transition: "box-shadow 0.25s ease-out, transform 0.25s ease-out",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 0 0 0.5px rgba(0,0,0,0.06), 0 2px 5px rgba(0,0,0,0.05), 0 6px 18px rgba(0,0,0,0.04), 0 12px 28px rgba(0,0,0,0.025)";
        e.currentTarget.style.transform = "translateY(-1.5px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 0 0 0.5px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.04), 0 3px 10px rgba(0,0,0,0.025), 0 8px 20px rgba(0,0,0,0.015)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        className="rounded-[10px] px-5 py-[18px] relative"
        style={{ background: "linear-gradient(150deg, #ffffff 0%, #fdfcfe 60%, #faf9fc 100%)" }}
      >
        {/* Ambient glow — per-card tint */}
        <div
          className="absolute -top-6 -right-6 w-32 h-32 rounded-full opacity-[0.035] group-hover:opacity-[0.06] pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${accent} 0%, transparent 65%)`,
            transition: "opacity 0.3s ease-out",
          }}
        />
        {/* Bottom edge tint */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[1px] opacity-[0.06]"
          style={{ background: `linear-gradient(90deg, transparent 10%, ${accent}, transparent 90%)` }}
        />

        <div className="flex items-start justify-between relative">
          <div className="flex-1 min-w-0">
            <p
              className="text-[10.5px] text-[#94949e] tracking-[0.5px] uppercase"
              style={{ fontWeight: 520 }}
            >
              {label}
            </p>
            <p
              className="text-[31px] text-[#111113] mt-2 tracking-[-1.6px] leading-[1]"
              style={{ fontWeight: 740 }}
            >
              {value}
            </p>
          </div>
          <div
            className="w-[36px] h-[36px] rounded-[9px] flex items-center justify-center shrink-0 group-hover:scale-[1.06]"
            style={{
              background: `linear-gradient(135deg, ${accentLight}, ${accentLight}cc)`,
              boxShadow: `inset 0 0 0 0.5px ${accent}14, 0 1px 2px ${accent}08`,
              transition: "transform 0.25s ease-out",
            }}
          >
            <Icon className="w-[16px] h-[16px]" strokeWidth={1.9} style={{ color: accent }} />
          </div>
        </div>

        <div className="flex items-center gap-1.5 mt-4 pt-[13px]" style={{ borderTop: "1px solid rgba(0,0,0,0.04)" }}>
          <span
            className={`inline-flex items-center gap-[1px] text-[11px] ${
              trendUp ? "text-[#059669]" : "text-[#dc2626]"
            }`}
            style={{ fontWeight: 550 }}
          >
            {trendUp ? (
              <ArrowUpRight className="w-[13px] h-[13px]" strokeWidth={2} />
            ) : (
              <ArrowDownRight className="w-[13px] h-[13px]" strokeWidth={2} />
            )}
            {trend}
          </span>
          <span className="text-[10.5px] text-[#d0d0d6]" style={{ fontWeight: 400 }}>
            vs last week
          </span>
        </div>
      </div>
    </div>
  );
}