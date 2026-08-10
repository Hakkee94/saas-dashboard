import { useState } from "react";
import { MoreHorizontal, Check, Plus } from "lucide-react";

interface Task {
  id: number;
  name: string;
  status: "To Do" | "In Progress" | "Done";
  priority: "High" | "Medium" | "Low";
  time: string;
}

const initialTasks: Task[] = [
  { id: 1, name: "Update onboarding flow", status: "In Progress", priority: "High", time: "2h ago" },
  { id: 2, name: "Review Q4 analytics report", status: "To Do", priority: "Medium", time: "4h ago" },
  { id: 3, name: "Design system audit", status: "Done", priority: "Low", time: "1d ago" },
  { id: 4, name: "API documentation update", status: "In Progress", priority: "High", time: "30m ago" },
  { id: 5, name: "User feedback synthesis", status: "To Do", priority: "Medium", time: "5h ago" },
];

const statusStyle: Record<string, { bg: string; text: string; border: string }> = {
  "To Do": {
    bg: "rgba(0,0,0,0.025)",
    text: "#a1a1aa",
    border: "0.5px solid rgba(0,0,0,0.04)",
  },
  "In Progress": {
    bg: "rgba(124,58,237,0.05)",
    text: "#7c3aed",
    border: "0.5px solid rgba(124,58,237,0.08)",
  },
  Done: {
    bg: "rgba(5,150,105,0.05)",
    text: "#059669",
    border: "0.5px solid rgba(5,150,105,0.08)",
  },
};

const priorityColor: Record<string, string> = {
  High: "#ef4444",
  Medium: "#d97706",
  Low: "#059669",
};

export function TaskList() {
  const [tasks] = useState(initialTasks);
  const done = tasks.filter((t) => t.status === "Done").length;
  const remaining = tasks.length - done;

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
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-[13.5px] text-[#111113] tracking-[-0.2px]" style={{ fontWeight: 620 }}>
            Today's Tasks
          </h3>
          <p className="text-[11.5px] text-[#b4b4be] mt-[2px]" style={{ fontWeight: 400 }}>
            {remaining} remaining · {done} done
          </p>
        </div>
        <button
          className="inline-flex items-center gap-1.5 px-3.5 py-[7px] rounded-[7px] text-white text-[11.5px] active:scale-[0.97]"
          style={{
            fontWeight: 520,
            background: "linear-gradient(135deg, #18181b, #27272a)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.14), 0 0 0 0.5px rgba(0,0,0,0.1), 0 2px 6px rgba(0,0,0,0.06)",
            transition: "box-shadow 0.2s ease-out, transform 0.15s ease-out",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 2px 5px rgba(0,0,0,0.16), 0 0 0 0.5px rgba(0,0,0,0.12), 0 4px 10px rgba(0,0,0,0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.14), 0 0 0 0.5px rgba(0,0,0,0.1), 0 2px 6px rgba(0,0,0,0.06)";
          }}
        >
          <Plus className="w-[13px] h-[13px]" strokeWidth={2.2} />
          Add Task
        </button>
      </div>

      <div>
        {tasks.map((task, i) => {
          const ss = statusStyle[task.status];
          const pc = priorityColor[task.priority];

          return (
            <div key={task.id}>
              <div
                className="flex items-center justify-between px-2.5 py-[10px] rounded-[8px] transition-all duration-200 ease-out group cursor-pointer"
                style={{ background: "transparent" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(0,0,0,0.015)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {/* Checkbox */}
                  <div
                    className="w-[18px] h-[18px] rounded-[5px] flex items-center justify-center shrink-0 transition-all duration-200 ease-out"
                    style={
                      task.status === "Done"
                        ? {
                            background: "linear-gradient(135deg, #059669, #047857)",
                            boxShadow: "0 1px 2px rgba(5,150,105,0.2)",
                          }
                        : task.status === "In Progress"
                        ? {
                            background: "#fff",
                            border: "1.5px solid #7c3aed",
                            boxShadow: "0 0 0 2px rgba(124,58,237,0.06)",
                          }
                        : {
                            background: "#fff",
                            border: "1.5px solid rgba(0,0,0,0.13)",
                          }
                    }
                  >
                    {task.status === "Done" && (
                      <Check className="w-[10px] h-[10px] text-white" strokeWidth={3} />
                    )}
                    {task.status === "In Progress" && (
                      <div className="w-[6px] h-[6px] rounded-[2px] bg-[#7c3aed]" />
                    )}
                  </div>

                  <span
                    className={`text-[13px] truncate transition-colors duration-200 ${
                      task.status === "Done" ? "line-through text-[#c8c8d0]" : "text-[#3f3f46]"
                    }`}
                    style={{ fontWeight: 420 }}
                  >
                    {task.name}
                  </span>
                </div>

                <div className="flex items-center gap-2 ml-3 shrink-0">
                  {/* Time — visible on hover */}
                  <span
                    className="text-[10px] text-[#d4d4db] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ fontWeight: 400 }}
                  >
                    {task.time}
                  </span>

                  {/* Priority dot */}
                  <div className="flex items-center gap-[5px]">
                    <div
                      className="w-[4px] h-[4px] rounded-full"
                      style={{ background: pc, opacity: 0.7 }}
                    />
                    <span className="text-[10.5px] text-[#b4b4be]" style={{ fontWeight: 420 }}>
                      {task.priority}
                    </span>
                  </div>

                  {/* Status badge */}
                  <span
                    className="px-[7px] py-[2px] rounded-[5px] text-[10px]"
                    style={{
                      fontWeight: 500,
                      background: ss.bg,
                      color: ss.text,
                      border: ss.border,
                    }}
                  >
                    {task.status}
                  </span>

                  {/* More */}
                  <button
                    className="w-[24px] h-[24px] rounded-[6px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 ease-out"
                    style={{ background: "transparent" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(0,0,0,0.04)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    <MoreHorizontal className="w-[14px] h-[14px] text-[#c4c4cc]" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
              {i < tasks.length - 1 && (
                <div className="mx-2.5 h-px" style={{ background: "rgba(0,0,0,0.03)" }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}