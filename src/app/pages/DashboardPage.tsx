import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, CirclePlus, ListTodo, TimerReset } from "lucide-react";
import { Panel } from "../components/dashboard/Panel";
import { StatCard } from "../components/dashboard/StatCard";
import { PriorityBadge, StatusBadge } from "../components/dashboard/TaskBadges";
import { overviewMetrics, productivitySeries, quickActions, recentActivity, todayTasks } from "../data/flowtrack";

const actionIcons = {
  plus: CirclePlus,
  timer: TimerReset,
  chart: BarChart3,
};

export function DashboardPage() {
  const [checkedRows, setCheckedRows] = useState<Record<number, boolean>>(
    () =>
      todayTasks.reduce<Record<number, boolean>>((acc, task) => {
        acc[task.id] = Boolean(task.completed);
        return acc;
      }, {}),
  );

  const completionRate = useMemo(() => {
    const completed = Object.values(checkedRows).filter(Boolean).length;
    return Math.round((completed / todayTasks.length) * 100);
  }, [checkedRows]);

  return (
    <div className="ft-page space-y-9">
      <section className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="ft-eyebrow">Today at a glance</p>
          <h2 className="mt-3 max-w-2xl break-words text-3xl font-semibold leading-[1.22] tracking-tight text-slate-950 [overflow-wrap:anywhere] sm:text-4xl">
            Stay on top of your sprint momentum.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            FlowTrack keeps your workload, focus sessions, and outcomes visible in one place so your day
            stays intentional.
          </p>
        </div>
        <div className="ft-panel max-w-sm self-start rounded-[28px] p-5">
          <p className="ft-eyebrow">Daily goal</p>
          <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="break-words text-3xl font-semibold leading-[1.2] tracking-tight text-slate-950 [overflow-wrap:anywhere]">
                {completionRate}%
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Completed from today&apos;s list</p>
            </div>
            <div className="rounded-2xl bg-violet-100/80 px-3 py-2 text-sm font-semibold leading-6 text-violet-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
              3 tasks left
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {overviewMetrics.map((metric) => (
          <StatCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid items-stretch gap-6 xl:grid-cols-3">
        <Panel
          className="h-full xl:col-span-2"
          header={
            <div>
              <h3 className="ft-section-title">Productivity trend</h3>
              <p className="ft-section-copy mt-1">Smooth output across the week with stronger focus blocks on Thursday and Friday.</p>
            </div>
          }
        >
          <div className="min-w-0">
            <ResponsiveContainer width="100%" minHeight={320}>
              <AreaChart data={productivitySeries} margin={{ top: 12, right: 8, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="flowtrackProductivity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.5} />
                    <stop offset="45%" stopColor="#8b5cf6" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.24)" strokeDasharray="4 8" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#7c8ba1", fontSize: 12 }} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  domain={[60, 100]}
                  tick={{ fill: "#7c8ba1", fontSize: 12 }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  cursor={{ stroke: "rgba(139,92,246,0.22)", strokeDasharray: "4 6" }}
                  content={({ active, payload, label }) =>
                    active && payload?.length ? (
                      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{label}</p>
                        <p className="mt-2 text-lg font-semibold text-slate-950">{payload[0].value}% productivity</p>
                      </div>
                    ) : null
                  }
                />
                <Area
                  type="monotone"
                  dataKey="productivity"
                  stroke="#8b5cf6"
                  strokeWidth={3.4}
                  fill="url(#flowtrackProductivity)"
                  dot={false}
                  activeDot={{ r: 5.5, fill: "#8b5cf6", stroke: "#ffffff", strokeWidth: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          className="flex h-full flex-col"
          header={
            <div>
              <h3 className="ft-section-title">Quick actions</h3>
              <p className="ft-section-copy mt-1">Jump back into the flows you use most.</p>
            </div>
          }
        >
          <div className="space-y-3.5">
            {quickActions.map((action) => {
              const Icon = actionIcons[action.icon];

              return (
                <button
                  key={action.title}
                  className="flex w-full items-start gap-4 rounded-3xl border border-slate-200/90 bg-slate-50/90 px-4 py-4 text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-violet-200 hover:bg-violet-50/75 hover:shadow-[0_10px_24px_rgba(139,92,246,0.08)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-violet-700 shadow-[0_8px_18px_rgba(15,23,42,0.06)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block break-words text-sm font-semibold leading-6 text-slate-950 [overflow-wrap:anywhere]">
                      {action.title}
                    </span>
                    <span className="mt-1.5 block break-words text-sm leading-6 text-slate-600 [overflow-wrap:anywhere]">
                      {action.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 border-t border-slate-200/80 pt-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h4 className="text-sm font-semibold text-slate-950">Recent activity</h4>
              <span className="text-xs font-medium text-slate-500">Last 24 hours</span>
            </div>
            <ul className="mt-4 space-y-3">
              {recentActivity.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-violet-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </section>

      <Panel
        header={
          <div>
            <h3 className="ft-section-title">Today&apos;s tasks</h3>
            <p className="ft-section-copy mt-1">Prioritized work for the rest of the day, with status and urgency at a glance.</p>
          </div>
        }
      >
        <div className="overflow-hidden rounded-[24px] border border-slate-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
          <div className="hidden grid-cols-[minmax(0,1.8fr)_140px_140px_140px] gap-4 bg-slate-50/90 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 md:grid">
            <span>Task</span>
            <span>Status</span>
            <span>Priority</span>
            <span>Focus Block</span>
          </div>
          <div className="divide-y divide-slate-200/80">
            {todayTasks.map((task) => {
              const isChecked = checkedRows[task.id];

              return (
                <div
                  key={task.id}
                  className="grid gap-y-5 gap-x-4 px-5 py-5 transition hover:bg-slate-50/90 md:grid-cols-[minmax(0,1.8fr)_140px_140px_140px] md:px-6"
                >
                  <div className="flex items-start gap-4">
                    <button
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                        isChecked
                          ? "border-violet-600 bg-violet-600 text-white"
                          : "border-slate-300 bg-white text-transparent hover:border-violet-300"
                      }`}
                      onClick={() =>
                        setCheckedRows((prev) => ({
                          ...prev,
                          [task.id]: !prev[task.id],
                        }))
                      }
                      aria-label={`Toggle ${task.title}`}
                    >
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current stroke-[2.5]">
                        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                      </svg>
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap">
                        <p
                          className={`max-w-full break-words text-base leading-6 font-semibold [overflow-wrap:anywhere] ${
                            isChecked ? "text-slate-400 line-through" : "text-slate-950"
                          }`}
                        >
                          {task.title}
                        </p>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium leading-5 text-slate-600">
                          {task.project}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm leading-6 text-slate-600">
                        <span>Due {task.dueDate}</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300" />
                        <span>Owner {task.assignee}</span>
                      </div>
                    </div>
                  </div>
                  <div className="md:self-center">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 md:hidden">Status</span>
                    <StatusBadge status={task.status} />
                  </div>
                  <div className="md:self-center">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 md:hidden">Priority</span>
                    <PriorityBadge priority={task.priority} />
                  </div>
                  <div className="md:self-center">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 md:hidden">Focus block</span>
                    <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium leading-6 text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
                      <ListTodo className="h-4 w-4 text-violet-600" />
                      {task.focusBlock}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Panel>
    </div>
  );
}