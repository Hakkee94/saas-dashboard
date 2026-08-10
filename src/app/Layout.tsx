import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";

const titles: Record<string, string> = {
  "/": "Overview",
  "/tasks": "Tasks",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export function Layout() {
  const { pathname } = useLocation();
  const title = titles[pathname] || "Overview";
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="lg:pl-[288px]">
        <TopBar title={title} onOpenSidebar={() => setIsSidebarOpen(true)} />
        <main className="min-h-[calc(100vh-81px)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}