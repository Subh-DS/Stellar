"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getSavedJobs, saveJob, unsaveJob } from "@/lib/savedJobs";
import { getAllJobs, JobStatus } from "@/lib/soroban";
import { formatUSDC } from "@/lib/usdc";
import Link from "next/link";

export default function SavedJobsPage() {
  const { walletAddress, role } = useApp();
  const [savedJobIds, setSavedJobIds] = useState([]);
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const userAddress = walletAddress || (role === "client" ? "GCLIENT_DEMO_ADDRESS" : "GFREELANCER_DEMO_ADDRESS");

  useEffect(() => {
    loadData();
  }, [userAddress]);

  const loadData = async () => {
    setLoading(true);
    const [saved, jobs] = await Promise.all([
      getSavedJobs(userAddress),
      getAllJobs()
    ]);
    setSavedJobIds(saved);
    setAllJobs(jobs);
    setLoading(false);
  };

  const savedJobs = allJobs.filter(job => savedJobIds.includes(job.id));

  const handleUnsave = async (jobId) => {
    await unsaveJob(userAddress, jobId);
    loadData();
  };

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
        
        {/* Header */}
        <div className="glass-strong rounded-2xl p-6 animate-slideUp relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500" />
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/25">
              <span className="text-3xl">🔖</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Saved Jobs</h1>
              <p className="text-gray-400 text-sm">{savedJobs.length} jobs bookmarked</p>
            </div>
          </div>
        </div>

        {/* Saved Jobs List */}
        {loading ? (
          <div className="glass-strong rounded-2xl p-12 text-center">
            <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" 
                 style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }} />
            <p className="text-gray-400 mt-4 font-mono">LOADING...</p>
          </div>
        ) : savedJobs.length === 0 ? (
          <div className="glass-strong rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">🔖</div>
            <h3 className="text-xl font-bold text-white mb-2">No Saved Jobs</h3>
            <p className="text-gray-400 mb-6">Save jobs you're interested in to find them later</p>
            <Link href="/jobs" className="btn-gradient">
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedJobs.map((job, i) => (
              <div 
                key={job.id}
                className="card-futuristic animate-slideUp"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`badge ${getStatusBadge(job.status)}`}>
                    {job.status}
                  </span>
                  <button
                    onClick={() => handleUnsave(job.id)}
                    className="text-pink-400 hover:text-pink-300 transition-colors"
                    title="Remove from saved"
                  >
                    ❤️
                  </button>
                </div>
                
                <h3 className="text-lg font-bold text-white mb-2">{job.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-2 mb-4">{job.description}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
                  <div>
                    <p className="text-xl font-bold text-green-400 crypto-value">{formatUSDC(job.amountUSDC)}</p>
                    <p className="text-xs text-gray-500">BUDGET</p>
                  </div>
                  
                  <Link 
                    href={`/escrow/${job.id}`}
                    className="bg-gray-800 hover:bg-cyan-500 hover:text-black text-gray-300 font-bold text-sm py-2 px-4 rounded-lg transition-all"
                  >
                    View →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
