"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import EscrowTimeline from "@/components/timeline/EscrowTimeline";
import StatusBadge from "@/components/StatusBadge";
import Button from "@/components/ui/Button";
import { getJob } from "@/lib/api";
import { formatDate, formatXLM, shortAddress, isPastDue } from "@/lib/format";

export default function JobDetailsPage({ role = "freelancer" }) {
  const params = useParams();
  const id = params?.id;

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);

    getJob(id)
      .then((j) => {
        if (!alive) return;
        setJob(j);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [id]);

  const pastDue = useMemo(() => (job ? isPastDue(job.deadline) : false), [job]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-56 rounded-lg bg-black/[0.06] dark:bg-white/[0.08]" />
        <div className="h-40 rounded-2xl bg-black/[0.06] dark:bg-white/[0.08]" />
        <div className="h-40 rounded-2xl bg-black/[0.06] dark:bg-white/[0.08]" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="rounded-2xl border border-app-border bg-app-panel p-8">
        <div className="text-sm font-semibold">Job not found</div>
        <div className="mt-2 text-sm text-app-muted">
          This is a mock frontend—jobs are stored locally.
        </div>
        <div className="mt-5">
          <Link href={role === "client" ? "/client/dashboard" : "/freelancer/dashboard"}>
            <Button variant="secondary">Back to dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-2xl font-semibold tracking-tight">{job.title}</h1>
            <StatusBadge status={job.status} />
          </div>
          <div className="mt-2 text-sm text-app-muted">
            <span className="font-medium text-app-text">{formatXLM(job.amountXLM)}</span>
            <span className="mx-2">•</span>
            <span className={pastDue ? "text-red-600 dark:text-red-300" : ""}>
              Deadline: {formatDate(job.deadline)}
            </span>
          </div>
        </div>

        <Link href={role === "client" ? "/client/dashboard" : "/freelancer/dashboard"}>
          <Button variant="secondary">Back</Button>
        </Link>
      </div>

      <EscrowTimeline status={job.status} />

      <div className="grid gap-4 lg:grid-cols-2">
        <InfoCard title="Participants">
          <Row label="Client" value={shortAddress(job.client)} />
          <Row label="Freelancer" value={shortAddress(job.freelancer)} />
        </InfoCard>

        <InfoCard title="Trust indicators">
          <ul className="space-y-2 text-sm text-app-muted">
            <li>
              <span className="font-medium text-app-text">Escrow locked</span> once funded.
            </li>
            <li>
              <span className="font-medium text-app-text">Pending approval</span> when marked completed.
            </li>
            <li>
              <span className="font-medium text-app-text">Released</span> after client approval.
            </li>
          </ul>
        </InfoCard>
      </div>
    </div>
  );
}

function InfoCard({ title, children }) {
  return (
    <div className="rounded-2xl border border-app-border bg-app-panel p-5 shadow-[var(--shadow-soft)]">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-4 space-y-2">{children}</div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-xs font-medium text-app-muted">{label}</div>
      <div className="truncate text-sm font-medium text-app-text">{value}</div>
    </div>
  );
}
