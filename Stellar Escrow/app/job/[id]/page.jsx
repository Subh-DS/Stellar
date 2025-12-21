"use client";

import JobDetailsPage from "@/components/pages/JobDetailsPage";
import { useApp } from "@/app/providers";

export default function JobDetailsRoute() {
  const { role } = useApp();
  return <JobDetailsPage role={role} />;
}
