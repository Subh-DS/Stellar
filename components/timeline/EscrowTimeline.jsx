import React from "react";

const steps = [
  { key: "CREATED", label: "Created" },
  { key: "FUNDED", label: "Funded" },
  { key: "COMPLETED", label: "Completed" },
  { key: "PAID", label: "Paid" },
];

const order = new Map(steps.map((s, i) => [s.key, i]));

function isStepActive(stepKey, currentStatus) {
  const idx = order.get(stepKey) ?? 0;
  const cur = order.get(currentStatus) ?? 0;
  return idx <= cur;
}

function trustCopy(status) {
  switch (status) {
    case "CREATED":
      return {
        title: "Draft created",
        body: "Share details, confirm amount + deadline, then fund escrow.",
      };
    case "FUNDED":
      return {
        title: "Escrow locked",
        body: "Funds are held in escrow while work is being delivered.",
      };
    case "COMPLETED":
      return {
        title: "Pending approval",
        body: "Freelancer marked complete. Client can approve release.",
      };
    case "PAID":
      return {
        title: "Released",
        body: "Payment has been released from escrow.",
      };
    case "REFUNDED":
      return {
        title: "Refunded",
        body: "Escrow was returned to the client.",
      };
    default:
      return { title: "Escrow", body: "Track the job through its lifecycle." };
  }
}

export default function EscrowTimeline({ status, compact = false }) {
  const info = trustCopy(status);

  return (
    <div className={compact ? "" : "rounded-2xl border border-app-border bg-app-panel p-5"}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-sm font-semibold">{info.title}</div>
          {!compact ? (
            <div className="mt-1 text-sm text-app-muted">{info.body}</div>
          ) : null}
        </div>
        <div className="hidden text-xs font-medium text-app-muted sm:block">
          Visual escrow timeline
        </div>
      </div>

      <div className={compact ? "mt-3" : "mt-5"}>
        <div className="flex items-center gap-2">
          {steps.map((s, i) => {
            const active = isStepActive(s.key, status) && status !== "REFUNDED";
            const isLast = i === steps.length - 1;

            return (
              <React.Fragment key={s.key}>
                <div className="flex items-center gap-2">
                  <div
                    className={[
                      "grid h-6 w-6 place-items-center rounded-full border text-[11px] font-bold",
                      active
                        ? "border-accent bg-accent text-white"
                        : "border-app-border bg-app-panel text-app-muted",
                    ].join(" ")}
                    aria-label={s.label}
                    title={s.label}
                  >
                    {i + 1}
                  </div>
                  {!compact ? (
                    <div className="text-xs font-medium text-app-muted">{s.label}</div>
                  ) : null}
                </div>
                {!isLast ? (
                  <div
                    className={[
                      "h-[2px] flex-1 rounded-full",
                      active ? "bg-accent/70" : "bg-app-border",
                    ].join(" ")}
                  />
                ) : null}
              </React.Fragment>
            );
          })}
        </div>

        {status === "REFUNDED" ? (
          <div className="mt-3 rounded-xl border border-app-border bg-red-500/10 px-3 py-2 text-xs font-medium text-red-700 dark:text-red-200">
            Refunded: escrow returned to the client.
          </div>
        ) : null}
      </div>
    </div>
  );
}
