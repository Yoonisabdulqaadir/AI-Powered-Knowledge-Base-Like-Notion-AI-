import * as React from "react";
import { cn } from "@/lib/cn";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-bg-secondary p-5 shadow-card " +
          "transition hover:shadow-lg hover:scale-[1.02]",
        className
      )}
      {...props}
    />
  );
}
