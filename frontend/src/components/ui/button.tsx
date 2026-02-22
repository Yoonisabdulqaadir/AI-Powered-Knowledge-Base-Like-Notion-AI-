import * as React from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "icon";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold " +
    "transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/20 " +
    "focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary disabled:pointer-events-none disabled:opacity-50";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-accent px-4 py-2 text-white shadow-sm hover:bg-accent-hover hover:shadow-md",
    secondary:
      "border border-border bg-transparent px-4 py-2 text-text-primary hover:bg-bg-secondary",
    ghost: "bg-transparent px-4 py-2 text-text-primary hover:bg-bg-secondary",
    icon: "h-10 w-10 rounded-full bg-transparent text-text-primary hover:bg-bg-secondary"
  };

  return (
    <button
      type={type}
      className={cn(base, variants[variant], className)}
      {...props}
    />
  );
}

