import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Panel } from "../components/dashboard/Panel";
import { PriorityBadge, StatusBadge } from "../components/dashboard/TaskBadges";
import { allTasks } from "../data/flowtrack";
import { cn } from "../components/ui/utils";

const filters = ["All", "To Do", "In Progress", "Done"] as const;

export function TasksPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");

  const filteredTasks = useMemo(
    () =>
      allTasks.filter((task) => {
        const matchesFilter = activeFilter === "All" || task.status === activeFilter;
        const matchesQuery =
          query.trim().length === 0 ||
          `${task.title} ${task.project} ${task.assignee}`.toLowerCase().includes(query.trim().toLowerCase());

        return matchesFilter && matchesQuery;
      }),
    [activeFilter, query],
  );

  return (
    <div className="ft-page space-y-8">
      <section className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="ft-eyebrow">Work queue</p>
          <h2 className="mt-3 max-w-2xl break-words text-3xl font-semibold leading-[1.22] tracking-tight text-slate-950 [overflow-wrap:anywhere] sm:text-4xl">
            Tasks built for focus, not clutter.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Filter your workload fast, keep priorities visible, and track ownership without losing context.
          </p>
        </div>
        <button className="ft-primary-button gap-2 self-start">
          <Plus className="h-4 w-4" />
          New Task
        </button>
      </section>

      <Panel>
        <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                className={cn("ft-filter", activeFilter === filter && "ft-filter-active")}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-[320px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="ft-input w-full pl-11"
              placeholder="Search by task, project, or owner"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[24px] border border-slate-200/80">
          <div className="hidden grid-cols-[minmax(0,1.8fr)_160px_140px_120px] gap-4 bg-slate-50/80 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 md:grid">
            <span>Task</span>
            <span>Status</span>
            <span>Priority</span>
            <span>Date</span>
          </div>

          <div className="divide-y divide-slate-200/80">
            {filteredTasks.map((task) => (
              <article
                key={task.id}
                className="grid gap-y-5 gap-x-4 px-5 py-5 transition hover:bg-slate-50/80 md:grid-cols-[minmax(0,1.8fr)_160px_140px_120px] md:px-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap">
                    <p className="max-w-full break-words text-base leading-6 font-semibold text-slate-900 [overflow-wrap:anywhere]">
                      {task.title}
                    </p>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium leading-5 text-slate-500">
                      {task.project}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm leading-6 text-slate-500">
                    <span>Owner {task.assignee}</span>
                    <span className="h-1 w-1 rounded-full bg-slate-300" />
                    <span>Focus block {task.focusBlock}</span>
                  </div>
                </div>
                <div>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 md:hidden">Status</span>
                  <StatusBadge status={task.status} />
                </div>
                <div>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 md:hidden">Priority</span>
                  <PriorityBadge priority={task.priority} />
                </div>
                <div>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 md:hidden">Date</span>
                  <p className="break-words text-sm leading-6 font-medium text-slate-600 [overflow-wrap:anywhere]">
                    {task.dueDate}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-3 text-sm leading-6 text-slate-500">
          <span>{filteredTasks.length} tasks visible</span>
          <span>{allTasks.length} total in workspace</span>
        </div>
      </Panel>
    </div>
  );
}