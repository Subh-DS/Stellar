import React from "react";

export default function Button({
  as: Comp = "button",
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary:
      "rounded-xl bg-accent text-white shadow-[var(--shadow-soft)] hover:bg-accent-2 hover:translate-y-[-1px]",
    secondary:
      "rounded-xl border border-app-border bg-app-panel text-app-text hover:bg-black/[0.03] dark:hover:bg-white/[0.06]",
    ghost: "rounded-xl text-app-text hover:bg-black/[0.04] dark:hover:bg-white/[0.06]",
    danger:
      "rounded-xl bg-red-600 text-white shadow-[var(--shadow-soft)] hover:bg-red-700",
  };

  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-4 text-sm",
    lg: "h-12 px-5 text-base",
  };

  return (
    <Comp
      className={[base, variants[variant], sizes[size], className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
