import React from "react";

const styles = {
  CREATED: "bg-slate-500/10 text-slate-700 dark:text-slate-200",
  FUNDED: "bg-blue-500/10 text-blue-700 dark:text-blue-200",
  COMPLETED: "bg-amber-500/10 text-amber-800 dark:text-amber-200",
  PAID: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
  REFUNDED: "bg-red-500/10 text-red-700 dark:text-red-200",
};

export default function StatusBadge({ status }) {
  const cls = styles[status] || styles.CREATED;

  return (
    <span
      className={[
        "inline-flex items-center rounded-full border border-app-border px-2.5 py-1 text-xs font-semibold",
        cls,
      ].join(" ")}
    >
      {status}
    </span>
  );
}
