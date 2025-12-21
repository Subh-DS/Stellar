"use client";

import { useCallback, useEffect, useState } from "react";
import {
  approveAndRelease,
  createJob,
  fundEscrow,
  listJobs,
  markCompleted,
} from "@/lib/api";

export function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listJobs();
      setJobs(data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const actions = {
    async create(payload) {
      const job = await createJob(payload);
      // localStorage persistence means listJobs() will reflect it.
      await refresh();
      return job;
    },
    async fund(id) {
      await fundEscrow(id);
      await refresh();
    },
    async complete(id) {
      await markCompleted(id);
      await refresh();
    },
    async approve(id) {
      await approveAndRelease(id);
      await refresh();
    },
  };

  return { jobs, loading, error, refresh, actions };
}
