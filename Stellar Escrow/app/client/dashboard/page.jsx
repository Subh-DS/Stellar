"use client";

import { useState, useEffect, useMemo } from "react";
import { useApp } from "@/app/providers";
import { createJob, depositFunds, getClientJobs, approveWork, rejectWork, JobStatus } from "@/lib/soroban";
import { getUSDCBalance, getEscrowLocked, lockInEscrow, formatUSDC, addTestFunds } from "@/lib/usdc";
import Link from "next/link";

export default function ClientDashboard() {
  const { walletAddress, role } = useApp();
  const [jobs, setJobs] = useState([]);
  const [balance, setBalance] = useState(0);
  const [escrowLocked, setEscrowLocked] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [newJob, setNewJob] = useState({ title: "", description: "", amount: "", deadline: "" });

  const clientAddress = walletAddress || "GCLIENT_DEMO_ADDRESS";
  const shortAddress = (addr) => addr ? `${addr.slice(0, 4)}...${addr.slice(-4)}` : "Not connected";

  useEffect(() => {
    loadData();
  }, [clientAddress]);

  const loadData = async () => {
    setLoading(true);
    const [clientJobs, usdcBalance, locked] = await Promise.all([
      getClientJobs(clientAddress),
      getUSDCBalance(clientAddress),
      getEscrowLocked(clientAddress)
    ]);
    setJobs(clientJobs);
    setBalance(usdcBalance);
    setEscrowLocked(locked);
    setLoading(false);
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    
    const amount = parseFloat(newJob.amount);
    if (amount < 1) {
      alert("Minimum job amount is $1 USDC");
      return;
    }
    if (amount > balance) {
      alert(`Insufficient balance. You have ${formatUSDC(balance)} available.`);
      return;
    }
    
    const deadline = new Date(newJob.deadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (deadline <= today) {
      alert("Deadline must be in the future");
      return;
    }
    
    try {
      const job = await createJob(clientAddress, newJob);
      await lockInEscrow(clientAddress, amount);
      await depositFunds(job.id, clientAddress, amount);
      setShowModal(false);
      setNewJob({ title: "", description: "", amount: "", deadline: "" });
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleApprove = async (jobId) => {
    try {
      await approveWork(jobId, clientAddress);
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddFunds = async () => {
    await addTestFunds(clientAddress, 500);
    loadData();
  };

  const stats = useMemo(() => ({
    total: jobs.length,
    active: jobs.filter(j => j.status === JobStatus.ACTIVE).length,
    pending: jobs.filter(j => j.status === JobStatus.SUBMITTED).length,
    completed: jobs.filter(j => j.status === JobStatus.COMPLETED).length,
    totalSpent: jobs.filter(j => j.status === JobStatus.COMPLETED).reduce((sum, j) => sum + j.amountUSDC, 0)
  }), [jobs]);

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
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
                <span className="text-3xl">👔</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Client Dashboard</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="text-gray-400 text-sm font-mono">{shortAddress(clientAddress)}</span>
                </div>
              </div>
            </div>
            
            {/* Balance Cards */}
            <div className="flex items-center gap-4">
              <div className="glass rounded-xl px-5 py-3 border border-green-500/20">
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Available</p>
                <p className="text-2xl font-bold text-green-400 crypto-value">{formatUSDC(balance)}</p>
              </div>
              <div className="glass rounded-xl px-5 py-3 border border-purple-500/20">
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">In Escrow</p>
                <p className="text-2xl font-bold text-purple-400 crypto-value">{formatUSDC(escrowLocked)}</p>
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="btn-gradient flex items-center gap-2 h-14"
              >
                <span className="text-lg">+</span> POST JOB
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: "Total Jobs", value: stats.total, icon: "📊", color: "cyan" },
            { label: "Active", value: stats.active, icon: "⚡", color: "purple" },
            { label: "Pending Review", value: stats.pending, icon: "⏳", color: "orange" },
            { label: "Completed", value: stats.completed, icon: "✅", color: "green" },
            { label: "Total Spent", value: formatUSDC(stats.totalSpent), icon: "💎", color: "pink" }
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

        {/* Quick Actions */}
        <div className="flex gap-3">
          <button onClick={handleAddFunds} className="btn-outline text-sm flex items-center gap-2">
            <span>💰</span> Add Test Funds
          </button>
          <Link href="/jobs" className="btn-outline text-sm flex items-center gap-2">
            <span>🔍</span> Browse Jobs
          </Link>
          <Link href="/analytics" className="btn-outline text-sm flex items-center gap-2">
            <span>📈</span> Analytics
          </Link>
        </div>

        {/* Jobs List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-purple-400">📋</span> Your Posted Jobs
          </h2>
          
          {loading ? (
            <div className="glass-strong rounded-2xl p-12 text-center">
              <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" 
                   style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }} />
              <p className="text-gray-400 mt-4 font-mono">LOADING CONTRACTS...</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="glass-strong rounded-2xl p-12 text-center">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-xl font-bold text-white mb-2">No Jobs Yet</h3>
              <p className="text-gray-400 mb-6">Deploy your first job contract to start hiring</p>
              <button onClick={() => setShowModal(true)} className="btn-gradient">
                POST YOUR FIRST JOB
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {jobs.map((job, i) => (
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
                      {job.freelancerAddress && (
                        <p className="text-xs text-purple-400 mt-2 flex items-center gap-1 font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                          Freelancer: {shortAddress(job.freelancerAddress)}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-1 font-mono">
                        ⏰ Deadline: {new Date(job.deadline).toLocaleDateString()}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-400 crypto-value">{formatUSDC(job.amountUSDC)}</p>
                        <p className="text-xs text-gray-500">ESCROWED</p>
                      </div>
                      
                      {job.status === JobStatus.SUBMITTED && (
                        <button
                          onClick={() => handleApprove(job.id)}
                          className="bg-green-500 hover:bg-green-400 text-black font-bold text-sm py-2 px-4 rounded-lg transition-all hover:shadow-lg hover:shadow-green-500/25"
                        >
                          ✓ APPROVE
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

      {/* Create Job Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-strong rounded-2xl shadow-2xl p-6 w-full max-w-lg animate-slideUp relative overflow-hidden">
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
            
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span>📜</span> Deploy New Job Contract
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white text-2xl transition-colors">
                ×
              </button>
            </div>
            
            <form onSubmit={handleCreateJob} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-bold">Job Title</label>
                <input
                  type="text"
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                  className="input-futuristic"
                  placeholder="e.g., Smart Contract Development"
                  required
                />
              </div>
              
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-bold">Description</label>
                <textarea
                  value={newJob.description}
                  onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                  className="input-futuristic min-h-24 resize-none"
                  placeholder="Describe the job requirements..."
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-bold">Budget (USDC)</label>
                  <input
                    type="number"
                    value={newJob.amount}
                    onChange={(e) => setNewJob({ ...newJob, amount: e.target.value })}
                    className="input-futuristic"
                    placeholder="100"
                    min="1"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-bold">Deadline</label>
                  <input
                    type="date"
                    value={newJob.deadline}
                    onChange={(e) => setNewJob({ ...newJob, deadline: e.target.value })}
                    className="input-futuristic"
                    required
                  />
                </div>
              </div>

              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4 text-sm text-cyan-400">
                <div className="flex items-start gap-2">
                  <span>⚡</span>
                  <div>
                    <p className="font-bold">Smart Contract Deployment</p>
                    <p className="text-cyan-500/80 text-xs mt-1">5% platform fee • Funds locked until approval • Instant release on completion</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="btn-outline flex-1">
                  CANCEL
                </button>
                <button type="submit" className="btn-gradient flex-1">
                  🚀 DEPLOY & FUND
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
