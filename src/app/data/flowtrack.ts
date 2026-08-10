export type TaskStatus = "To Do" | "In Progress" | "Done";
export type TaskPriority = "Low" | "Medium" | "High";

export interface FlowTask {
  id: number;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  project: string;
  assignee: string;
  focusBlock: string;
  completed?: boolean;
}

export const sidebarItems = [
  { to: "/", label: "Overview", icon: "overview" },
  { to: "/tasks", label: "Tasks", icon: "tasks" },
  { to: "/analytics", label: "Analytics", icon: "analytics" },
  { to: "/settings", label: "Settings", icon: "settings" },
] as const;

export const currentUser = {
  name: "John Doe",
  email: "john@flowtrack.io",
  role: "Product Lead",
  plan: "Free Plan",
  initials: "JD",
};

export const overviewMetrics = [
  {
    label: "Tasks Today",
    value: "14",
    trend: "+12%",
    trendDirection: "up" as const,
    accent: "violet",
    note: "2 more than yesterday",
  },
  {
    label: "Completed",
    value: "9",
    trend: "+18%",
    trendDirection: "up" as const,
    accent: "emerald",
    note: "Strong finish rate",
  },
  {
    label: "Productivity %",
    value: "86%",
    trend: "+4.3%",
    trendDirection: "up" as const,
    accent: "indigo",
    note: "Based on focus blocks",
  },
  {
    label: "Focus Time",
    value: "5.6h",
    trend: "-0.8%",
    trendDirection: "down" as const,
    accent: "amber",
    note: "38 mins left to goal",
  },
] as const;

export const productivitySeries = [
  { day: "Mon", productivity: 72, focus: 3.2 },
  { day: "Tue", productivity: 78, focus: 4.1 },
  { day: "Wed", productivity: 74, focus: 3.8 },
  { day: "Thu", productivity: 88, focus: 5.4 },
  { day: "Fri", productivity: 84, focus: 5.1 },
  { day: "Sat", productivity: 69, focus: 2.4 },
  { day: "Sun", productivity: 76, focus: 3.6 },
] as const;

export const quickActions = [
  {
    title: "Add Task",
    description: "Capture new work for this sprint.",
    icon: "plus",
  },
  {
    title: "Focus Session",
    description: "Start a 45 minute deep-work timer.",
    icon: "timer",
  },
  {
    title: "View Analytics",
    description: "Open weekly productivity insights.",
    icon: "chart",
  },
] as const;

export const recentActivity = [
  "Moved onboarding audit to In Progress",
  "Closed 3 review tasks in the Growth board",
  "Logged a 42 min focus block",
  "Shared this week's snapshot with design",
] as const;

export const todayTasks: FlowTask[] = [
  {
    id: 1,
    title: "Refine onboarding empty states",
    status: "In Progress",
    priority: "High",
    dueDate: "Today, 2:00 PM",
    project: "Product Design",
    assignee: "JD",
    focusBlock: "45 min",
  },
  {
    id: 2,
    title: "Review CRM integration tickets",
    status: "To Do",
    priority: "Medium",
    dueDate: "Today, 4:30 PM",
    project: "Operations",
    assignee: "AM",
    focusBlock: "30 min",
  },
  {
    id: 3,
    title: "Ship analytics filter polish",
    status: "Done",
    priority: "High",
    dueDate: "Completed at 10:12 AM",
    project: "Dashboard UI",
    assignee: "JD",
    focusBlock: "60 min",
    completed: true,
  },
  {
    id: 4,
    title: "Draft Q2 planning summary",
    status: "To Do",
    priority: "Low",
    dueDate: "Today, 6:00 PM",
    project: "Leadership",
    assignee: "SR",
    focusBlock: "20 min",
  },
] as const;

export const allTasks: FlowTask[] = [
  ...todayTasks,
  {
    id: 5,
    title: "Prepare stakeholder demo notes",
    status: "Done",
    priority: "Medium",
    dueDate: "Apr 10",
    project: "Growth",
    assignee: "JD",
    focusBlock: "25 min",
    completed: true,
  },
  {
    id: 6,
    title: "QA dashboard responsive states",
    status: "In Progress",
    priority: "High",
    dueDate: "Apr 11",
    project: "Dashboard UI",
    assignee: "MK",
    focusBlock: "50 min",
  },
  {
    id: 7,
    title: "Document design system tokens",
    status: "To Do",
    priority: "Low",
    dueDate: "Apr 12",
    project: "Design System",
    assignee: "EL",
    focusBlock: "35 min",
  },
  {
    id: 8,
    title: "Sync release checklist with engineering",
    status: "Done",
    priority: "Medium",
    dueDate: "Apr 8",
    project: "Release",
    assignee: "JD",
    focusBlock: "40 min",
    completed: true,
  },
];

export const analyticsMetrics = [
  { label: "Tasks Completed", value: "142", trend: "+12.4%", trendDirection: "up" as const },
  { label: "Avg Focus Time", value: "4.8h", trend: "+6.1%", trendDirection: "up" as const },
  { label: "Team Velocity", value: "91%", trend: "+3.8%", trendDirection: "up" as const },
  { label: "Missed Deadlines", value: "3", trend: "-2", trendDirection: "down" as const },
] as const;

export const tasksCompletedSeries = [
  { label: "Mon", value: 11 },
  { label: "Tue", value: 16 },
  { label: "Wed", value: 12 },
  { label: "Thu", value: 19 },
  { label: "Fri", value: 18 },
  { label: "Sat", value: 8 },
  { label: "Sun", value: 10 },
] as const;

export const focusTimeSeries = [
  { label: "Mon", value: 3.5 },
  { label: "Tue", value: 4.2 },
  { label: "Wed", value: 3.8 },
  { label: "Thu", value: 5.6 },
  { label: "Fri", value: 5.1 },
  { label: "Sat", value: 2.4 },
  { label: "Sun", value: 3.1 },
] as const;

export const monthlyProductivitySeries = [
  { label: "Jan", value: 76 },
  { label: "Feb", value: 81 },
  { label: "Mar", value: 84 },
  { label: "Apr", value: 88 },
  { label: "May", value: 86 },
  { label: "Jun", value: 92 },
] as const;

export const profileFields = [
  { label: "Full Name", value: "John Doe" },
  { label: "Email Address", value: "john@flowtrack.io" },
  { label: "Role", value: "Product Lead" },
  { label: "Company", value: "FlowTrack Labs" },
] as const;

export const notificationPreferences = [
  {
    id: "daily-digest",
    label: "Daily digest",
    description: "Receive a summary of tasks and focus time every evening.",
    enabled: true,
  },
  {
    id: "mentions",
    label: "Mentions and comments",
    description: "Be notified when teammates tag you inside projects.",
    enabled: true,
  },
  {
    id: "weekly-report",
    label: "Weekly report",
    description: "Get a Monday overview with trend changes and milestones.",
    enabled: false,
  },
] as const;
