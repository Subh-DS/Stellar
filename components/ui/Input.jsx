import React from "react";

export default function Input({ label, hint, className = "", ...props }) {
  return (
    <label className="block">
      {label ? (
        <div className="mb-1.5 text-xs font-medium text-app-muted">{label}</div>
      ) : null}
      <input
        className={[
          "h-11 w-full rounded-xl border border-app-border bg-app-panel px-3 text-sm text-app-text shadow-sm",
          "placeholder:text-app-muted/60",
          "focus:outline-none focus:ring-2 focus:ring-accent/30",
          className,
        ].join(" ")}
        {...props}
      />
      {hint ? <div className="mt-1 text-xs text-app-muted">{hint}</div> : null}
    </label>
  );
}
