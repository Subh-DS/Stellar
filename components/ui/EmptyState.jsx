import React from "react";

export default function EmptyState({ title, body, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-app-border bg-app-panel p-10 text-center">
      <div className="text-sm font-semibold">{title}</div>
      {body ? <div className="mt-2 text-sm text-app-muted">{body}</div> : null}
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}
