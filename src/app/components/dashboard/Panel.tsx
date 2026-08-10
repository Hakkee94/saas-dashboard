import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "../ui/utils";

interface PanelProps extends PropsWithChildren {
  className?: string;
  header?: ReactNode;
}

export function Panel({ className, header, children }: PanelProps) {
  return (
    <section className={cn("ft-panel", className)}>
      {header ? <div className="mb-7 flex items-start justify-between gap-4">{header}</div> : null}
      {children}
    </section>
  );
}
