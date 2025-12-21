"use client";

import React from "react";
import { JobStatus } from "@/lib/soroban";
import { formatUSDC } from "@/lib/usdc";

/**
 * EscrowStatus - Visual escrow status indicator with progress timeline
 */
export default function EscrowStatus({ job, compact = false }) {
  if (!job) return null;

  // Calculate time remaining
  const getTimeRemaining = () => {
    const diff = new Date(job.deadline) - new Date();
    if (diff < 0) return { expired: true, text: "Expired", percent: 0 };
    
    const totalTime = new Date(job.deadline) - new Date(job.createdAt);
    const elapsed = new Date() - new Date(job.createdAt);
    const percent = Math.max(0, Math.min(100, 100 - (elapsed / totalTime) * 100));
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    return {
      expired: false,
      text: days > 0 ? `${days}d ${hours}h left` : `${hours}h left`,
      percent
    };
  };

  const timeRemaining = getTimeRemaining();

  // Status configuration
  const statusConfig = {
    [JobStatus.CREATED]: { color: "bg-gray-400", label: "Created", step: 0 },
    [JobStatus.FUNDED]: { color: "bg-blue-500", label: "Funded", step: 1 },
    [JobStatus.ACTIVE]: { color: "bg-yellow-500", label: "In Progress", step: 2 },
    [JobStatus.SUBMITTED]: { color: "bg-purple-500", label: "Submitted", step: 3 },
    [JobStatus.COMPLETED]: { color: "bg-green-500", label: "Completed", step: 4 },
    [JobStatus.REFUNDED]: { color: "bg-red-500", label: "Refunded", step: -1 }
  };

  const currentStatus = statusConfig[job.status] || statusConfig[JobStatus.CREATED];
  const steps = ["Created", "Funded", "Active", "Submitted", "Completed"];

  // Compact view (for job cards)
  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${currentStatus.color}`} />
        <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
          {currentStatus.label}
        </span>
        {!timeRemaining.expired && job.status !== JobStatus.COMPLETED && (
          <>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <span className={`text-xs ${timeRemaining.percent < 20 ? "text-red-500" : "text-gray-500"}`}>
              {timeRemaining.text}
            </span>
          </>
        )}
      </div>
    );
  }

  // Full view
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${currentStatus.color}`} />
          <span className="font-medium text-gray-900 dark:text-white">{currentStatus.label}</span>
        </div>
        <span className="text-lg font-bold text-green-600">{formatUSDC(job.amountUSDC)}</span>
      </div>

      {/* Progress Timeline */}
      <div className="relative mb-4">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isCompleted = currentStatus.step >= index;
            const isCurrent = currentStatus.step === index;
            
            return (
              <React.Fragment key={step}>
                <div className="flex flex-col items-center z-10">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    isCompleted 
                      ? "bg-green-500 text-white" 
                      : "bg-gray-200 dark:bg-gray-700 text-gray-500"
                  } ${isCurrent ? "ring-2 ring-offset-2 ring-green-500" : ""}`}>
                    {isCompleted ? "✓" : index + 1}
                  </div>
                  <span className={`text-xs mt-1 ${isCompleted ? "text-green-600" : "text-gray-400"}`}>
                    {step}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 -mt-4 ${
                    currentStatus.step > index ? "bg-green-500" : "bg-gray-200 dark:bg-gray-700"
                  }`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Deadline Progress Bar */}
      {job.status !== JobStatus.COMPLETED && job.status !== JobStatus.REFUNDED && (
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-gray-500">Deadline</span>
            <span className={timeRemaining.expired ? "text-red-500" : "text-gray-600 dark:text-gray-400"}>
              {timeRemaining.text}
            </span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all ${
                timeRemaining.expired ? "bg-red-500" :
                timeRemaining.percent < 20 ? "bg-yellow-500" : "bg-green-500"
              }`}
              style={{ width: `${timeRemaining.percent}%` }}
            />
          </div>
        </div>
      )}

      {/* Refunded State */}
      {job.status === JobStatus.REFUNDED && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
          <p className="text-sm text-red-700 dark:text-red-400">
            This job was refunded. Funds returned to client.
          </p>
        </div>
      )}
    </div>
  );
}
