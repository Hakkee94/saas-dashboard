import { useState } from "react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

const data = [
  { day: "Mon", productivity: 72 },
  { day: "Tue", productivity: 85 },
  { day: "Wed", productivity: 78 },
  { day: "Thu", productivity: 92 },
  { day: "Fri", productivity: 88 },
  { day: "Sat", productivity: 65 },
  { day: "Sun", productivity: 70 },
];

const periods = ["Week", "Month", "Year"] as const;

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-[8px] px-3 py-2"
      style={{
        background: "#18181b",
        boxShadow: "0 8px 24px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      <p className="text-[10px] text-[#71717a] mb-[2px]" style={{ fontWeight: 400 }}>
        {label}
      </p>
      <p className="text-[13px] text-white tracking-[-0.2px]" style={{ fontWeight: 600 }}>
        {payload[0].value}%
      </p>
    </div>
  );
};

export function ActivityChart() {
  const [activePeriod, setActivePeriod] = useState(0);

  return (
    <div
      className="rounded-[11px] p-6"
      style={{
        background: "linear-gradient(150deg, #ffffff 0%, #fdfcfe 60%, #faf9fc 100%)",
        boxShadow:
          "0 0 0 0.5px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.04), 0 3px 10px rgba(0,0,0,0.025), 0 8px 20px rgba(0,0,0,0.015)",
        transition: "box-shadow 0.3s ease-out",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 0 0 0.5px rgba(0,0,0,0.06), 0 2px 5px rgba(0,0,0,0.05), 0 6px 18px rgba(0,0,0,0.04), 0 12px 28px rgba(0,0,0,0.025)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 0 0 0.5px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.04), 0 3px 10px rgba(0,0,0,0.025), 0 8px 20px rgba(0,0,0,0.015)";
      }}
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-[13.5px] text-[#111113] tracking-[-0.2px]" style={{ fontWeight: 620 }}>
            Productivity
          </h3>
          <p className="text-[11.5px] text-[#b4b4be] mt-[2px]" style={{ fontWeight: 400 }}>
            Weekly performance overview
          </p>
        </div>
        <div
          className="flex gap-[2px] rounded-[7px] p-[3px]"
          style={{ background: "rgba(0,0,0,0.03)" }}
        >
          {periods.map((period, i) => (
            <button
              key={period}
              onClick={() => setActivePeriod(i)}
              className="px-3 py-[4px] rounded-[5px] text-[11px] transition-all duration-200 ease-out"
              style={{
                fontWeight: activePeriod === i ? 520 : 420,
                color: activePeriod === i ? "#3f3f46" : "#a1a1aa",
                ...(activePeriod === i
                  ? {
                      background: "#fff",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.05), 0 0 0 0.5px rgba(0,0,0,0.04)",
                    }
                  : {}),
              }}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={248}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
          <defs>
            <linearGradient id="prodGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.14} />
              <stop offset="30%" stopColor="#7c3aed" stopOpacity={0.06} />
              <stop offset="70%" stopColor="#7c3aed" stopOpacity={0.02} />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            stroke="rgba(0,0,0,0.025)"
            strokeDasharray="0"
            vertical={false}
          />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10.5, fill: "#c4c4cc", fontWeight: 450 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10.5, fill: "#d4d4db", fontWeight: 400 }}
            dx={-4}
            domain={[50, 100]}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: "rgba(124,58,237,0.15)",
              strokeWidth: 1,
              strokeDasharray: "3 3",
            }}
          />
          <Area
            type="monotone"
            dataKey="productivity"
            stroke="#7c3aed"
            strokeWidth={2.8}
            fill="url(#prodGradient)"
            dot={false}
            activeDot={{
              r: 5,
              stroke: "#7c3aed",
              strokeWidth: 2.8,
              fill: "#fff",
              style: { filter: "drop-shadow(0 2px 4px rgba(124,58,237,0.3))" },
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}