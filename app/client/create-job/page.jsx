"use client";

import Link from "next/link";
import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import EscrowTimeline from "@/components/timeline/EscrowTimeline";
import { useJobs } from "@/lib/useJobs";
import { useApp } from "@/app/providers";

export default function CreateJobPage() {
  const { walletAddress } = useApp();
  const { actions } = useJobs();

  const client = walletAddress || "GCL7…CLIENT";

  const [form, setForm] = useState({
    title: "",
    freelancer: "",
    amountXLM: "",
    deadline: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [createdId, setCreatedId] = useState(null);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Create job</h1>
          <div className="mt-1 text-sm text-app-muted">
            Create an escrow-backed agreement with a freelancer.
          </div>
        </div>
        <Link href="/client/dashboard">
          <Button variant="secondary">Back</Button>
        </Link>
      </div>

      <div className="rounded-2xl border border-app-border bg-app-panel p-5 shadow-[var(--shadow-soft)]">
        <div className="text-sm font-semibold">How it works</div>
        <div className="mt-1 text-sm text-app-muted">
          This UI models the escrow lifecycle. Funding happens later via Stellar/Soroban.
        </div>
        <div className="mt-4">
          <EscrowTimeline status="CREATED" />
        </div>
      </div>

      <form
        className="rounded-2xl border border-app-border bg-app-panel p-6 shadow-[var(--shadow-soft)] space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setSubmitting(true);
          try {
            const job = await actions.create({ ...form, client });
            setCreatedId(job.id);
            setForm({ title: "", freelancer: "", amountXLM: "", deadline: "" });
          } finally {
            setSubmitting(false);
          }
        }}
      >
        <div className="grid gap-4">
          <Input
            label="Job title"
            placeholder="e.g. Design system clean-up"
            value={form.title}
            onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
          />
          <Input
            label="Freelancer address"
            placeholder="G…"
            hint="UI-only for now. In production this should be validated."
            value={form.freelancer}
            onChange={(e) => setForm((s) => ({ ...s, freelancer: e.target.value }))}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Amount (XLM)"
              placeholder="120"
              inputMode="decimal"
              value={form.amountXLM}
              onChange={(e) => setForm((s) => ({ ...s, amountXLM: e.target.value }))}
            />
            <Input
              label="Deadline"
              type="date"
              value={form.deadline}
              onChange={(e) => setForm((s) => ({ ...s, deadline: e.target.value }))}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="text-xs text-app-muted">
            Client: <span className="font-medium text-app-text">{client}</span>
          </div>

          <Button disabled={submitting} type="submit">
            {submitting ? "Creating…" : "Create job"}
          </Button>
        </div>

        {createdId ? (
          <div className="mt-4 rounded-xl border border-app-border bg-accent/10 px-4 py-3 text-sm">
            <div className="font-semibold">Job created</div>
            <div className="mt-1 text-app-muted">
              View it here: {" "}
              <Link className="font-semibold text-accent" href={`/job/${createdId}`}>
                Job #{createdId}
              </Link>
            </div>
          </div>
        ) : null}
      </form>
    </div>
  );
}
