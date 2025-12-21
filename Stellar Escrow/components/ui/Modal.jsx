"use client";

import React, { useEffect } from "react";

export default function Modal({ open, title, description, children, onClose }) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => onClose?.()}
      />

      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="w-full max-w-lg rounded-2xl border border-app-border bg-app-panel shadow-[var(--shadow)]">
          <div className="border-b border-app-border p-5">
            <div className="text-sm font-semibold">{title}</div>
            {description ? (
              <div className="mt-1 text-sm text-app-muted">{description}</div>
            ) : null}
          </div>

          <div className="p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
