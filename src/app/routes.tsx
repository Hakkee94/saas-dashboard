import { createBrowserRouter } from "react-router";
import { Layout } from "./Layout";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Layout,
      children: [
        {
          index: true,
          lazy: async () => ({
            Component: (await import("./pages/DashboardPage")).DashboardPage,
          }),
        },
        {
          path: "tasks",
          lazy: async () => ({
            Component: (await import("./pages/TasksPage")).TasksPage,
          }),
        },
        {
          path: "analytics",
          lazy: async () => ({
            Component: (await import("./pages/AnalyticsPage")).AnalyticsPage,
          }),
        },
        {
          path: "settings",
          lazy: async () => ({
            Component: (await import("./pages/SettingsPage")).SettingsPage,
          }),
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
