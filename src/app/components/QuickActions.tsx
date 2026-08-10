import { Plus, Timer, BarChart3, ArrowRight } from "lucide-react";

const actions = [
  { icon: Plus, label: "Add Task", desc: "Create a new task", color: "#7c3aed" },
  { icon: Timer, label: "Focus Session", desc: "Start a deep work timer", color: "#6d28d9" },
  { icon: BarChart3, label: "View Analytics", desc: "See your stats", color: "#8b5cf6" },
];

export function QuickActions() {
  return (
    <div
      className="rounded-[11px] p-5 flex flex-col h-full"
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
      <h3 className="text-[13.5px] text-[#111113] tracking-[-0.2px] mb-3.5" style={{ fontWeight: 620 }}>
        Quick Actions
      </h3>

      <div className="space-y-[3px]">
        {actions.map((action) => (
          <button
            key={action.label}
            className="w-full flex items-center gap-3 px-2.5 py-[10px] rounded-[8px] text-left group transition-all duration-200 ease-out active:scale-[0.99]"
            style={{ background: "transparent" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(0,0,0,0.015)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            <div
              className="w-[34px] h-[34px] rounded-[8px] flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:scale-[1.04]"
              style={{
                background: `${action.color}06`,
                border: `0.5px solid ${action.color}0c`,
              }}
            >
              <action.icon
                className="w-[15px] h-[15px]"
                strokeWidth={1.8}
                style={{ color: action.color }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] text-[#3f3f46]" style={{ fontWeight: 500 }}>
                {action.label}
              </p>
              <p className="text-[10.5px] text-[#c4c4cc]" style={{ fontWeight: 400 }}>
                {action.desc}
              </p>
            </div>
            <ArrowRight className="w-[13px] h-[13px] text-[#e0e0e6] group-hover:text-[#b4b4be] group-hover:translate-x-[2px] transition-all duration-200 ease-out shrink-0" />
          </button>
        ))}
      </div>

      {/* Spacer pushes Recent Activity to the bottom */}
      <div className="flex-1" />

      {/* Recent activity */}
      <div className="pt-4" style={{ borderTop: "1px solid rgba(0,0,0,0.04)" }}>
        <p className="text-[10px] tracking-[0.5px] text-[#d0d0d6] uppercase mb-3" style={{ fontWeight: 500 }}>
          Recent Activity
        </p>
        <div className="space-y-[10px]">
          {[
            { text: "Completed design review", time: "2m ago" },
            { text: "Started focus session", time: "1h ago" },
            { text: "Added 3 new tasks", time: "3h ago" },
          ].map((item) => (
            <div key={item.text} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-[3px] h-[3px] rounded-full"
                  style={{ background: "rgba(0,0,0,0.12)" }}
                />
                <span className="text-[11.5px] text-[#9b9ba6]" style={{ fontWeight: 400 }}>
                  {item.text}
                </span>
              </div>
              <span className="text-[10px] text-[#d4d4db]" style={{ fontWeight: 400 }}>
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}