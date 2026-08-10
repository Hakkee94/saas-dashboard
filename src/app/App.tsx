import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  return (
    <RouterProvider
      router={router}
      fallbackElement={
        <div className="flex min-h-screen items-center justify-center bg-background">
          <div className="ft-panel rounded-[28px] px-6 py-5 text-sm font-medium text-slate-500">Loading FlowTrack...</div>
        </div>
      }
    />
  );
}
