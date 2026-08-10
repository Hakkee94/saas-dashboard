import type { TaskPriority, TaskStatus } from "../../data/flowtrack";
import { cn } from "../ui/utils";

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1",
        status === "Done" && "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
        status === "In Progress" && "bg-violet-50 text-violet-700 ring-violet-200/70",
        status === "To Do" && "bg-slate-100 text-slate-600 ring-slate-200/70",
      )}
    >
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium",
        priority === "High" && "bg-rose-50 text-rose-700",
        priority === "Medium" && "bg-amber-50 text-amber-700",
        priority === "Low" && "bg-emerald-50 text-emerald-700",
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          priority === "High" && "bg-rose-500",
          priority === "Medium" && "bg-amber-500",
          priority === "Low" && "bg-emerald-500",
        )}
      />
      {priority}
    </span>
  );
}
