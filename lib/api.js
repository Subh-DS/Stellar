import { seedJobs } from "@/lib/mockJobs";

const STORAGE_KEY = "ff.jobs";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function load() {
  if (typeof window === "undefined") return seedJobs;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedJobs;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedJobs;
    return parsed;
  } catch {
    return seedJobs;
  }
}

function save(jobs) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  } catch {
    // ignore
  }
}

function nextId(jobs) {
  const max = jobs.reduce((m, j) => Math.max(m, Number(j.id)), 0);
  return String(max + 1);
}

/**
 * API placeholder:
 * Replace these with real HTTP calls (or Next.js API proxy) when backend is ready.
 */
export async function listJobs() {
  await sleep(350);
  return load();
}

export async function getJob(id) {
  await sleep(250);
  return load().find((j) => String(j.id) === String(id)) || null;
}

export async function createJob({ title, freelancer, amountXLM, deadline, client }) {
  await sleep(450);

  const jobs = load();
  const job = {
    id: nextId(jobs),
    title: title || "New job",
    client,
    freelancer,
    amountXLM: Number(amountXLM),
    deadline,
    status: "CREATED",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const next = [job, ...jobs];
  save(next);
  return job;
}

export async function markCompleted(id) {
  await sleep(350);
  const jobs = load();
  const next = jobs.map((j) => {
    if (String(j.id) !== String(id)) return j;
    if (j.status === "PAID" || j.status === "REFUNDED") return j;
    return { ...j, status: "COMPLETED", updatedAt: new Date().toISOString() };
  });
  save(next);
  return next.find((j) => String(j.id) === String(id)) || null;
}

export async function approveAndRelease(id) {
  await sleep(450);
  const jobs = load();
  const next = jobs.map((j) => {
    if (String(j.id) !== String(id)) return j;
    if (j.status !== "COMPLETED") return j;
    return { ...j, status: "PAID", updatedAt: new Date().toISOString() };
  });
  save(next);
  return next.find((j) => String(j.id) === String(id)) || null;
}

export async function fundEscrow(id) {
  await sleep(450);
  const jobs = load();
  const next = jobs.map((j) => {
    if (String(j.id) !== String(id)) return j;
    if (j.status !== "CREATED") return j;
    return { ...j, status: "FUNDED", updatedAt: new Date().toISOString() };
  });
  save(next);
  return next.find((j) => String(j.id) === String(id)) || null;
}
