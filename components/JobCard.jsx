"use client";

import Link from "next/link";
import { JobStatus } from "@/lib/soroban";
import { formatUSDC } from "@/lib/usdc";
import { shortAddress } from "@/lib/format";
import EscrowStatus from "@/components/EscrowStatus";

export default function JobCard({ job, actions, showClient = false, showFreelancer = false }) {
  if (!job) return null;

  // Deadline countdown
  const getDeadlineText = () => {
    const diff = new Date(job.deadline) - new Date();
    if (diff < 0) return { text: "Expired", urgent: true };
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    const text = days > 0 ? `${days}d ${hours}h left` : `${hours}h left`;
    const urgent = days === 0 && hours < 24;
    
    return { text, urgent };
  };

  const deadline = getDeadlineText();

  // Status badge styling
  const getStatusStyle = () => {
    const styles = {
      [JobStatus.CREATED]: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
      [JobStatus.FUNDED]: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
      [JobStatus.ACTIVE]: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300",
      [JobStatus.SUBMITTED]: "bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300",
      [JobStatus.COMPLETED]: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300",
      [JobStatus.REFUNDED]: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300"
    };
    return styles[job.status] || styles[JobStatus.CREATED];
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:border-gray-300 dark:hover:border-gray-600 transition">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <Link href={`/escrow/${job.id}`} className="group">
            <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition truncate">
              {job.title}
            </h3>
          </Link>
          {job.description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
              {job.description}
            </p>
          )}
        </div>
        <span className={`ml-3 px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${getStatusStyle()}`}>
          {job.status}
        </span>
      </div>

      {/* Escrow Status (compact) */}
      <EscrowStatus job={job} compact />

      {/* Info Row */}
      <div className="flex items-center gap-3 mt-3 text-xs text-gray-500 dark:text-gray-400">
        <span className="font-semibold text-green-600 dark:text-green-400 text-sm">
          {formatUSDC(job.amountUSDC)}
        </span>
        <span className="text-gray-300 dark:text-gray-600">|</span>
        <span className={deadline.urgent ? "text-red-500" : ""}>
          {deadline.text}
        </span>
        {showClient && job.clientAddress && (
          <>
            <span className="text-gray-300 dark:text-gray-600">|</span>
            <span>Client: {shortAddress(job.clientAddress)}</span>
          </>
        )}
        {showFreelancer && job.freelancerAddress && (
          <>
            <span className="text-gray-300 dark:text-gray-600">|</span>
            <span>Freelancer: {shortAddress(job.freelancerAddress)}</span>
          </>
        )}
      </div>

      {/* Submitted Work Preview */}
      {job.submittedWork && job.status === JobStatus.SUBMITTED && (
        <div className="mt-3 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-100 dark:border-purple-800">
          <p className="text-xs font-medium text-purple-700 dark:text-purple-300 mb-1">Work Submitted:</p>
          <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
            {job.submittedWork.description}
          </p>
        </div>
      )}

      {/* Actions */}
      {actions && (
        <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
          {actions}
        </div>
      )}
    </div>
  );
}
