import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Panel } from "../components/dashboard/Panel";
import {
  analyticsMetrics,
  focusTimeSeries,
  monthlyProductivitySeries,
  tasksCompletedSeries,
} from "../data/flowtrack";

function MetricCard({
  label,
  value,
  trend,
  trendDirection,
}: {
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
}) {
  const TrendIcon = trendDirection === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <article className="ft-panel ft-panel-hover flex h-full flex-col gap-4">
      <p className="ft-eyebrow">{label}</p>
      <p className="break-words text-3xl font-semibold leading-[1.2] tracking-tight text-slate-950 [overflow-wrap:anywhere]">
        {value}
      </p>
      <span
        className={`inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
          trendDirection === "up" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
        }`}
      >
        <TrendIcon className="h-3.5 w-3.5" />
        {trend}
      </span>
    </article>
  );
}

export function AnalyticsPage() {
  return (
    <div className="ft-page space-y-9">
      <section>
        <p className="ft-eyebrow">Performance analytics</p>
        <h2 className="mt-3 max-w-2xl break-words text-3xl font-semibold leading-[1.22] tracking-tight text-slate-950 [overflow-wrap:anywhere] sm:text-4xl">
          See where productivity compounds.
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          Track completed work, focus consistency, and monthly performance with one visual language across every chart.
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Panel
          header={
            <div>
              <h3 className="ft-section-title">Tasks completed</h3>
              <p className="ft-section-copy mt-1">Daily output with the strongest throughput late in the week.</p>
            </div>
          }
        >
          <div className="min-w-0">
            <ResponsiveContainer width="100%" minHeight={300}>
              <BarChart data={tasksCompletedSeries}>
                <defs>
                  <linearGradient id="tasksCompletedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#6d28d9" stopOpacity={0.92} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.22)" strokeDasharray="4 8" />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#7c8ba1", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#7c8ba1", fontSize: 12 }} />
                <Tooltip
                  cursor={{ fill: "rgba(139,92,246,0.08)" }}
                  content={({ active, payload, label }) =>
                    active && payload?.length ? (
                      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{label}</p>
                        <p className="mt-2 text-lg font-semibold text-slate-950">{payload[0].value} tasks</p>
                      </div>
                    ) : null
                  }
                />
                <Bar dataKey="value" fill="url(#tasksCompletedGradient)" radius={[14, 14, 8, 8]} barSize={34} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          header={
            <div>
              <h3 className="ft-section-title">Focus time</h3>
              <p className="ft-section-copy mt-1">Average deep-work hours with a gentle, consistent curve.</p>
            </div>
          }
        >
          <div className="min-w-0">
            <ResponsiveContainer width="100%" minHeight={300}>
              <AreaChart data={focusTimeSeries} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="focusArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.46} />
                    <stop offset="50%" stopColor="#6366f1" stopOpacity={0.16} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.22)" strokeDasharray="4 8" />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#7c8ba1", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#7c8ba1", fontSize: 12 }} />
                <Tooltip
                  content={({ active, payload, label }) =>
                    active && payload?.length ? (
                      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{label}</p>
                        <p className="mt-2 text-lg font-semibold text-slate-950">{payload[0].value} hours</p>
                      </div>
                    ) : null
                  }
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#6366f1"
                  strokeWidth={3.35}
                  fill="url(#focusArea)"
                  dot={false}
                  activeDot={{ r: 5.5, fill: "#6366f1", stroke: "#ffffff", strokeWidth: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          className="xl:col-span-2"
          header={
            <div>
              <h3 className="ft-section-title">Monthly productivity</h3>
              <p className="ft-section-copy mt-1">Consistent improvement over the last six months with a stronger close in June.</p>
            </div>
          }
        >
          <div className="min-w-0">
            <ResponsiveContainer width="100%" minHeight={320}>
              <LineChart data={monthlyProductivitySeries} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.22)" strokeDasharray="4 8" />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#7c8ba1", fontSize: 12 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  domain={[70, 100]}
                  tick={{ fill: "#7c8ba1", fontSize: 12 }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  content={({ active, payload, label }) =>
                    active && payload?.length ? (
                      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{label}</p>
                        <p className="mt-2 text-lg font-semibold text-slate-950">{payload[0].value}% productivity</p>
                      </div>
                    ) : null
                  }
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#0f172a"
                  strokeWidth={3.35}
                  dot={{ fill: "#ffffff", stroke: "#0f172a", strokeWidth: 2.2, r: 4.25 }}
                  activeDot={{ r: 6.25, fill: "#8b5cf6", stroke: "#ffffff", strokeWidth: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </section>
    </div>
  );
}