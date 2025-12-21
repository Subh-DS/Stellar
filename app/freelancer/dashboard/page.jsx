"use client";

import { useState, useEffect, useMemo } from "react";
import { useApp } from "@/app/providers";
import { getFreelancerJobs, getAvailableJobs, acceptJob, submitWork, JobStatus } from "@/lib/soroban";
import { getUSDCBalance, getEscrowLocked, formatUSDC, addTestFunds } from "@/lib/usdc";
import Link from "next/link";

export default function FreelancerDashboard() {
  const { walletAddress } = useApp();
  const [myJobs, setMyJobs] = useState([]);
  const [availableJobs, setAvailableJobs] = useState([]);
  const [balance, setBalance] = useState(0);
  const [pendingEarnings, setPendingEarnings] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showSubmitModal, setShowSubmitModal] = useState(null);
  const [workDescription, setWorkDescription] = useState("");

  const freelancerAddress = walletAddress || "GFREELANCER_DEMO_ADDRESS";
  const shortAddress = (addr) => addr ? `${addr.slice(0, 4)}...${addr.slice(-4)}` : "Not connected";

  useEffect(() => {
    loadData();
  }, [freelancerAddress]);

  const loadData = async () => {
    setLoading(true);
    const [myJobsList, available, usdcBalance] = await Promise.all([
      getFreelancerJobs(freelancerAddress),
      getAvailableJobs(),
      getUSDCBalance(freelancerAddress)
    ]);
    setMyJobs(myJobsList);
    setAvailableJobs(available);
    setBalance(usdcBalance);
    
    const pending = myJobsList
      .filter(j => j.status === JobStatus.SUBMITTED || j.status === JobStatus.ACTIVE)
      .reduce((sum, j) => sum + (j.amountUSDC * 0.95), 0);
    setPendingEarnings(pending);
    
    setLoading(false);
  };

  const handleAcceptJob = async (jobId) => {
    try {
      await acceptJob(jobId, freelancerAddress);
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSubmitWork = async (jobId) => {
    if (!workDescription.trim()) {
      alert("Please describe what you've completed before submitting.");
      return;
    }
    try {
      await submitWork(jobId, freelancerAddress, { description: workDescription, files: [] });
      setShowSubmitModal(null);
      setWorkDescription("");
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  const stats = useMemo(() => ({
    active: myJobs.filter(j => j.status === JobStatus.ACTIVE).length,
    submitted: myJobs.filter(j => j.status === JobStatus.SUBMITTED).length,
    completed: myJobs.filter(j => j.status === JobStatus.COMPLETED).length,
    earnings: myJobs
      .filter(j => j.status === JobStatus.COMPLETED)
      .reduce((sum, j) => sum + (j.payment?.freelancerAmount || 0), 0)
  }), [myJobs]);

  const getStatusBadge = (status) => {
    const badges = {
      [JobStatus.FUNDED]: "badge-funded",
      [JobStatus.ACTIVE]: "badge-active",
      [JobStatus.SUBMITTED]: "badge-submitted",
      [JobStatus.COMPLETED]: "badge-completed"
    };
    return badges[status] || "badge";
  };

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        
        {/* Header Section */}
        <div className="glass-strong rounded-2xl p-6 animate-slideUp relative overflow-hidden">
          {/* Top accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <span className="text-3xl">💼</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Freelancer Dashboard</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="text-gray-400 text-sm font-mono">{shortAddress(freelancerAddress)}</span>
                </div>
              </div>
            </div>
            
            {/* Balance Cards */}
            <div className="flex items-center gap-4">
              <div className="glass rounded-xl px-5 py-3 border border-green-500/30">
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Available</p>
                <p className="text-2xl font-bold text-green-400 crypto-value">{formatUSDC(balance)}</p>
              </div>
              <div className="glass rounded-xl px-5 py-3 border border-yellow-500/30">
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Pending</p>
                <p className="text-2xl font-bold text-yellow-400 crypto-value">{formatUSDC(pendingEarnings)}</p>
              </div>
              <Link href="/jobs" className="btn-gradient flex items-center gap-2 h-14">
                🔍 FIND WORK
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Jobs", value: stats.active, icon: "⚡", color: "cyan" },
            { label: "Pending Review", value: stats.submitted, icon: "⏳", color: "orange" },
            { label: "Completed", value: stats.completed, icon: "✅", color: "green" },
            { label: "Total Earned", value: formatUSDC(stats.earnings), icon: "💎", color: "green" }
          ].map((stat, i) => (
            <div key={stat.label} className="stat-card animate-slideUp" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="flex items-center gap-3">
                <div className={`stat-card-icon ${stat.color}`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-xl font-bold text-white crypto-value">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Available Jobs */}
        {availableJobs.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <span className="text-cyan-400">🔥</span> Available Contracts
              <span className="bg-cyan-500/20 text-cyan-400 text-xs px-3 py-1 rounded-full font-mono border border-cyan-500/30">
                {availableJobs.length} NEW
              </span>
            </h2>
            
            <div className="grid gap-4">
              {availableJobs.slice(0, 3).map((job, i) => (
                <div key={job.id} className="card-futuristic border-cyan-500/30 animate-slideUp relative overflow-hidden" style={{ animationDelay: `${i * 0.05}s` }}>
                  {/* Glow effect */}
                  <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-cyan-500/10 to-transparent pointer-events-none" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-white">{job.title}</h3>
                        <span className="badge badge-funded">
                          💰 FUNDED
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm line-clamp-2">{job.description}</p>
                      <p className="text-xs text-gray-500 mt-2 font-mono">
                        ⏰ Deadline: {new Date(job.deadline).toLocaleDateString()}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-400 crypto-value">{formatUSDC(job.amountUSDC)}</p>
                        <p className="text-xs text-gray-500">BUDGET</p>
                      </div>
                      
                      <button
                        onClick={() => handleAcceptJob(job.id)}
                        className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-sm py-2.5 px-5 rounded-lg transition-all hover:shadow-lg hover:shadow-cyan-500/25"
                      >
                        ⚡ ACCEPT
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {availableJobs.length > 3 && (
              <Link href="/jobs" className="block text-center text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
                View all {availableJobs.length} available contracts →
              </Link>
            )}
          </div>
        )}

        {/* My Jobs */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-purple-400">📋</span> My Active Contracts
          </h2>
          
          {loading ? (
            <div className="glass-strong rounded-2xl p-12 text-center">
              <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" 
                   style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }} />
              <p className="text-gray-400 mt-4 font-mono">SYNCING BLOCKCHAIN...</p>
            </div>
          ) : myJobs.length === 0 ? (
            <div className="glass-strong rounded-2xl p-12 text-center">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-white mb-2">No Active Contracts</h3>
              <p className="text-gray-400 mb-6">Accept job contracts to start earning USDC</p>
              <Link href="/jobs" className="btn-gradient">
                BROWSE AVAILABLE JOBS
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {myJobs.map((job, i) => (
                <div key={job.id} className="card-futuristic animate-slideUp" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-white">{job.title}</h3>
                        <span className={`badge ${getStatusBadge(job.status)}`}>
                          {job.status}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm line-clamp-2">{job.description}</p>
                      <p className="text-xs text-purple-400 mt-2 flex items-center gap-1 font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                        Client: {shortAddress(job.clientAddress)}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-400 crypto-value">{formatUSDC(job.amountUSDC * 0.95)}</p>
                        <p className="text-xs text-gray-500">YOUR PAYMENT</p>
                      </div>
                      
                      {job.status === JobStatus.ACTIVE && (
                        <button
                          onClick={() => setShowSubmitModal(job.id)}
                          className="bg-purple-500 hover:bg-purple-400 text-white font-bold text-sm py-2 px-4 rounded-lg transition-all hover:shadow-lg hover:shadow-purple-500/25"
                        >
                          📤 SUBMIT
                        </button>
                      )}
                      
                      <Link href={`/escrow/${job.id}`} className="btn-outline text-sm py-2 px-4">
                        VIEW TX →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Submit Work Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-strong rounded-2xl shadow-2xl p-6 w-full max-w-lg animate-slideUp relative overflow-hidden">
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500" />
            
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span>📤</span> Submit Deliverables
              </h2>
              <button onClick={() => setShowSubmitModal(null)} className="text-gray-400 hover:text-white text-2xl transition-colors">
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-bold">
                  Work Description
                </label>
                <textarea
                  value={workDescription}
                  onChange={(e) => setWorkDescription(e.target.value)}
                  className="input-futuristic min-h-32 resize-none"
                  placeholder="Describe what you've completed..."
                />
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-sm text-yellow-400">
                <div className="flex items-start gap-2">
                  <span>⚠️</span>
                  <div>
                    <p className="font-bold">Submission Notice</p>
                    <p className="text-yellow-500/80 text-xs mt-1">Ensure all deliverables are complete. Payment will be released upon client approval.</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowSubmitModal(null)} className="btn-outline flex-1">
                  CANCEL
                </button>
                <button onClick={() => handleSubmitWork(showSubmitModal)} className="btn-gradient flex-1">
                  ✓ SUBMIT FOR REVIEW
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
