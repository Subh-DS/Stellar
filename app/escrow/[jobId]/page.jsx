"use client";

import Link from "next/link";
import React, { useState, useEffect, use } from "react";
import { useApp } from "@/app/providers";
import { 
  getJob, 
  acceptJob, 
  submitWork, 
  approveWork, 
  rejectWork, 
  refundClient, 
  JobStatus 
} from "@/lib/soroban";
import { formatUSDC, releaseFromEscrow, refundFromEscrow } from "@/lib/usdc";

export default function EscrowPage({ params }) {
  const resolvedParams = use(params);
  const jobId = resolvedParams.jobId;
  const { walletAddress, role } = useApp();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const shortAddress = (addr) => addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : "N/A";

  useEffect(() => {
    async function loadJob() {
      try {
        const jobData = await getJob(jobId);
        setJob(jobData);
      } catch (error) {
        console.error("Failed to load job:", error);
      } finally {
        setLoading(false);
      }
    }
    loadJob();
  }, [jobId]);

  const getTimeRemaining = () => {
    if (!job) return null;
    const diff = new Date(job.deadline) - new Date();
    if (diff < 0) return { expired: true, text: "Expired", color: "text-red-600" };
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    let color = "text-green-600";
    if (days < 1) color = "text-amber-600";
    if (days < 0) color = "text-red-600";
    
    return {
      expired: false,
      days,
      hours,
      minutes,
      text: `${days}d ${hours}h ${minutes}m`,
      color
    };
  };

  const getStatusSteps = () => {
    const steps = [
      { key: "created", label: "Created", icon: "📝", done: true },
      { key: "funded", label: "Funded", icon: "💰", done: [JobStatus.FUNDED, JobStatus.ACTIVE, JobStatus.SUBMITTED, JobStatus.COMPLETED].includes(job?.status) },
      { key: "active", label: "In Progress", icon: "⚡", done: [JobStatus.ACTIVE, JobStatus.SUBMITTED, JobStatus.COMPLETED].includes(job?.status) },
      { key: "submitted", label: "Submitted", icon: "📤", done: [JobStatus.SUBMITTED, JobStatus.COMPLETED].includes(job?.status) },
      { key: "completed", label: "Completed", icon: "✅", done: job?.status === JobStatus.COMPLETED }
    ];
    return steps;
  };

  const handleAccept = async () => {
    setProcessing(true);
    try {
      await acceptJob(job.id, walletAddress);
      setJob(await getJob(jobId));
    } catch (error) {
      alert(error.message);
    } finally {
      setProcessing(false);
    }
  };

  const handleSubmit = async () => {
    const description = prompt("Describe your completed work:");
    if (description) {
      setProcessing(true);
      try {
        await submitWork(job.id, walletAddress, { description });
        setJob(await getJob(jobId));
      } catch (error) {
        alert(error.message);
      } finally {
        setProcessing(false);
      }
    }
  };

  const handleApprove = async () => {
    setProcessing(true);
    try {
      await approveWork(job.id, walletAddress);
      await releaseFromEscrow(job.clientAddress, job.freelancerAddress, job.amountUSDC - job.platformFee, job.platformFee);
      setJob(await getJob(jobId));
      alert("Payment released successfully!");
    } catch (error) {
      alert(error.message);
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    const reason = prompt("Rejection reason:");
    if (reason) {
      setProcessing(true);
      try {
        await rejectWork(job.id, walletAddress, reason);
        setJob(await getJob(jobId));
      } catch (error) {
        alert(error.message);
      } finally {
        setProcessing(false);
      }
    }
  };

  const handleRefund = async () => {
    setProcessing(true);
    try {
      await refundClient(job.id);
      await refundFromEscrow(job.clientAddress, job.amountUSDC);
      setJob(await getJob(jobId));
      alert("Refund processed!");
    } catch (error) {
      alert(error.message);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-radial bg-grid flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" 
               style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }} />
          <p className="text-gray-400 mt-4 font-mono">LOADING CONTRACT...</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gradient-radial bg-grid flex items-center justify-center">
        <div className="text-center glass-strong rounded-2xl p-8">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-xl font-bold text-white mb-2">Job Not Found</h2>
          <p className="text-gray-400 mb-6">This job may have been deleted or doesn't exist.</p>
          <Link href="/jobs" className="btn-gradient">
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const timeRemaining = getTimeRemaining();
  
  // SECURITY: Only match by wallet address - role alone is NOT sufficient
  const isClient = walletAddress && job.clientAddress === walletAddress;
  const isFreelancer = walletAddress && job.freelancerAddress === walletAddress;
  const canAcceptJob = walletAddress && !job.freelancerAddress && job.status === JobStatus.FUNDED;

  const getStatusBadge = (status) => {
    const badges = {
      [JobStatus.CREATED]: "bg-gray-100 text-gray-700",
      [JobStatus.FUNDED]: "bg-blue-100 text-blue-700",
      [JobStatus.ACTIVE]: "bg-violet-100 text-violet-700",
      [JobStatus.SUBMITTED]: "bg-amber-100 text-amber-700",
      [JobStatus.COMPLETED]: "bg-green-100 text-green-700",
      [JobStatus.REFUNDED]: "bg-red-100 text-red-700"
    };
    return badges[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href={role === "client" ? "/client/dashboard" : "/freelancer/dashboard"} className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </Link>
          <span className="text-sm text-gray-500 font-mono">ID: {shortAddress(job.id)}</span>
        </div>

        {/* Main Card */}
        <div className="glass-strong rounded-2xl overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
          
          {/* Status Header */}
          <div className={`px-6 py-4 ${
            job.status === JobStatus.COMPLETED ? 'bg-green-500/10 border-b border-green-500/30' :
            job.status === JobStatus.REFUNDED ? 'bg-red-500/10 border-b border-red-500/30' : 'bg-cyan-500/10 border-b border-cyan-500/30'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`badge ${
                  job.status === JobStatus.COMPLETED ? 'badge-completed' :
                  job.status === JobStatus.FUNDED ? 'badge-funded' :
                  job.status === JobStatus.ACTIVE ? 'badge-active' :
                  job.status === JobStatus.SUBMITTED ? 'badge-submitted' : 'badge'
                }`}>
                  {job.status}
                </span>
                {job.status === JobStatus.COMPLETED && <span className="text-green-400">🎉 Job Completed!</span>}
                {job.status === JobStatus.REFUNDED && <span className="text-red-400">💸 Refunded</span>}
              </div>
              <div className={`text-right ${timeRemaining?.color}`}>
                <p className="text-sm font-medium text-gray-400">{timeRemaining?.expired ? "Deadline Passed" : "Time Remaining"}</p>
                <p className="text-lg font-bold text-white">{timeRemaining?.text}</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Job Details */}
            <div>
              <h1 className="text-2xl font-bold text-white mb-2">{job.title}</h1>
              <p className="text-gray-400">{job.description}</p>
            </div>

            {/* Amount & Deadline */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4 border border-green-500/30">
                <p className="text-sm text-gray-500 mb-1">Escrow Amount</p>
                <p className="text-3xl font-bold text-green-400 crypto-value">{formatUSDC(job.amountUSDC)}</p>
                <div className="mt-2 pt-2 border-t border-gray-700">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Platform fee (5%)</span>
                    <span className="text-gray-400">{formatUSDC(job.platformFee)}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-500">Freelancer receives</span>
                    <span className="text-green-400 font-semibold">{formatUSDC(job.amountUSDC - job.platformFee)}</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-xl p-4 border border-cyan-500/30">
                <p className="text-sm text-gray-500 mb-1">Deadline</p>
                <p className={`text-2xl font-bold ${timeRemaining?.color}`}>
                  {new Date(job.deadline).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(job.deadline).toLocaleDateString('en-US', { year: 'numeric' })}
                </p>
              </div>
            </div>

            {/* Participants */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4 border border-purple-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">👔</span>
                  <p className="text-sm font-semibold text-purple-400">Client</p>
                  {isClient && <span className="bg-purple-500/20 text-purple-400 text-xs px-2 py-0.5 rounded-full border border-purple-500/30">You</span>}
                </div>
                <p className="font-mono text-sm text-gray-400">{shortAddress(job.clientAddress)}</p>
              </div>
              <div className="glass rounded-xl p-4 border border-cyan-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">💼</span>
                  <p className="text-sm font-semibold text-cyan-400">Freelancer</p>
                  {isFreelancer && <span className="bg-cyan-500/20 text-cyan-400 text-xs px-2 py-0.5 rounded-full border border-cyan-500/30">You</span>}
                </div>
                <p className="font-mono text-sm text-gray-400">
                  {job.freelancerAddress ? shortAddress(job.freelancerAddress) : "Not assigned yet"}
                </p>
              </div>
            </div>

            {/* Progress Timeline */}
            <div className="glass rounded-xl p-4 border border-gray-700">
              <p className="text-sm font-semibold text-gray-400 mb-4">Escrow Progress</p>
              <div className="flex items-center justify-between">
                {getStatusSteps().map((step, i) => (
                  <React.Fragment key={step.key}>
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                        step.done 
                          ? "bg-green-500 text-white" 
                          : "bg-gray-700 text-gray-400"
                      }`}>
                        {step.done ? "✓" : step.icon}
                      </div>
                      <span className={`text-xs mt-2 font-medium ${step.done ? "text-green-400" : "text-gray-500"}`}>
                        {step.label}
                      </span>
                    </div>
                    {i < 4 && (
                      <div className={`flex-1 h-1 mx-2 rounded-full ${
                        step.done ? "bg-green-500" : "bg-gray-700"
                      }`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Submitted Work */}
            {job.submittedWork && (
              <div className="glass rounded-xl p-4 border border-purple-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">📦</span>
                  <p className="text-sm font-semibold text-purple-400">Submitted Work</p>
                </div>
                <p className="text-gray-300">{job.submittedWork.description}</p>
                <p className="text-xs text-gray-500 mt-2">
                  Submitted: {new Date(job.submittedWork.submittedAt).toLocaleString()}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 flex-wrap">
              {canAcceptJob && (
                <button onClick={handleAccept} disabled={processing} className="btn-gradient">
                  {processing ? "Processing..." : "Accept This Job"}
                </button>
              )}
              
              {isFreelancer && job.status === JobStatus.ACTIVE && (
                <button onClick={handleSubmit} disabled={processing} className="btn-gradient">
                  {processing ? "Processing..." : "Submit Work"}
                </button>
              )}

              {isClient && job.status === JobStatus.SUBMITTED && (
                <>
                  <button onClick={handleApprove} disabled={processing} className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
                    {processing ? "Processing..." : "Approve & Release Payment"}
                  </button>
                  <button onClick={handleReject} disabled={processing} className="btn-outline">
                    Request Revision
                  </button>
                </>
              )}

              {isClient && timeRemaining?.expired && 
               ![JobStatus.COMPLETED, JobStatus.REFUNDED].includes(job.status) && (
                <button onClick={handleRefund} disabled={processing} className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
                  Request Refund
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="glass-strong rounded-2xl p-6">
          <h2 className="font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-lg">📜</span> Transaction History
          </h2>
          <div className="space-y-3">
            <HistoryItem 
              title="Job Created" 
              date={job.createdAt} 
              subtitle={`By ${shortAddress(job.clientAddress)}`}
              icon="📝"
            />
            {job.fundedAt && (
              <HistoryItem 
                title="Escrow Funded" 
                date={job.fundedAt} 
                amount={job.amountUSDC}
                icon="💰"
              />
            )}
            {job.acceptedAt && (
              <HistoryItem 
                title="Job Accepted" 
                date={job.acceptedAt} 
                subtitle={`By ${shortAddress(job.freelancerAddress)}`}
                icon="🤝"
              />
            )}
            {job.submittedWork && (
              <HistoryItem 
                title="Work Submitted" 
                date={job.submittedWork.submittedAt} 
                icon="📤"
              />
            )}
            {job.completedAt && (
              <HistoryItem 
                title="Payment Released" 
                date={job.completedAt} 
                amount={job.payment?.freelancerAmount}
                success
                icon="✅"
              />
            )}
            {job.refundedAt && (
              <HistoryItem 
                title="Refunded to Client" 
                date={job.refundedAt} 
                amount={job.amountUSDC}
                error
                icon="💸"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function HistoryItem({ title, date, subtitle, amount, success, error, icon }) {
  return (
    <div className={`flex items-center justify-between p-4 rounded-xl ${
      success ? 'bg-green-500/10 border border-green-500/30' : error ? 'bg-red-500/10 border border-red-500/30' : 'glass border border-gray-700'
    }`}>
      <div className="flex items-center gap-3">
        <span className="text-xl">{icon}</span>
        <div>
          <p className={`font-medium ${success ? 'text-green-400' : error ? 'text-red-400' : 'text-white'}`}>
            {title}
          </p>
          <p className="text-xs text-gray-500">
            {new Date(date).toLocaleString()}
            {subtitle && ` • ${subtitle}`}
          </p>
        </div>
      </div>
      {amount && (
        <span className={`font-bold crypto-value ${success ? 'text-green-400' : error ? 'text-red-400' : 'text-cyan-400'}`}>
          {formatUSDC(amount)}
        </span>
      )}
    </div>
  );
}
