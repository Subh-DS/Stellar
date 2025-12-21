"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getAllJobs, JobStatus } from "@/lib/soroban";
import { formatUSDC } from "@/lib/usdc";
import Link from "next/link";

export default function JobsPage() {
  const { walletAddress, role } = useApp();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    const allJobs = await getAllJobs();
    setJobs(allJobs);
    setLoading(false);
  };

  const shortAddress = (addr) => addr ? `${addr.slice(0, 4)}...${addr.slice(-4)}` : "N/A";

  const filteredJobs = jobs
    .filter(job => {
      if (filter === "all") return true;
      if (filter === "available") return job.status === JobStatus.FUNDED;
      if (filter === "active") return job.status === JobStatus.ACTIVE;
      if (filter === "completed") return job.status === JobStatus.COMPLETED;
      return true;
    })
    .filter(job => {
      if (!searchTerm) return true;
      return job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
             job.description.toLowerCase().includes(searchTerm.toLowerCase());
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "highest") return b.amountUSDC - a.amountUSDC;
      if (sortBy === "lowest") return a.amountUSDC - b.amountUSDC;
      return 0;
    });

  const getStatusBadge = (status) => {
    const badges = {
      [JobStatus.FUNDED]: "badge-funded",
      [JobStatus.ACTIVE]: "badge-active",
      [JobStatus.SUBMITTED]: "badge-submitted",
      [JobStatus.COMPLETED]: "badge-completed"
    };
    return badges[status] || "badge";
  };

  const stats = {
    total: jobs.length,
    available: jobs.filter(j => j.status === JobStatus.FUNDED).length,
    active: jobs.filter(j => j.status === JobStatus.ACTIVE).length,
    completed: jobs.filter(j => j.status === JobStatus.COMPLETED).length,
    totalValue: jobs.reduce((sum, j) => sum + j.amountUSDC, 0)
  };

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        
        {/* Header */}
        <div className="glass-strong rounded-2xl p-6 relative overflow-hidden">
          {/* Top accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">🌐</span> Job Marketplace
              </h1>
              <p className="text-gray-400 text-sm mt-1">Browse funded smart contract jobs</p>
            </div>
            
            {/* Search */}
            <div className="flex items-center gap-3 flex-1 max-w-xl">
              <div className="relative flex-1">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search contracts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-futuristic pl-12"
                />
              </div>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-futuristic w-auto cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Budget</option>
                <option value="lowest">Lowest Budget</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: "Total Jobs", value: stats.total, icon: "📊", color: "cyan" },
            { label: "Available", value: stats.available, icon: "🟢", color: "green" },
            { label: "In Progress", value: stats.active, icon: "⚡", color: "purple" },
            { label: "Completed", value: stats.completed, icon: "✅", color: "green" },
            { label: "Total Value", value: formatUSDC(stats.totalValue), icon: "💎", color: "pink" }
          ].map((stat) => (
            <div key={stat.label} className="stat-card text-center">
              <span className="text-2xl">{stat.icon}</span>
              <p className="text-lg font-bold text-white mt-2 crypto-value">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {[
            { key: "all", label: "All Jobs", icon: "📋" },
            { key: "available", label: "Available", icon: "🔓" },
            { key: "active", label: "In Progress", icon: "⚡" },
            { key: "completed", label: "Completed", icon: "✓" }
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                filter === f.key
                  ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/25"
                  : "glass text-gray-400 hover:text-cyan-400 hover:border-cyan-500/50"
              }`}
            >
              <span>{f.icon}</span> {f.label}
            </button>
          ))}
        </div>

        {/* Jobs Grid */}
        {loading ? (
          <div className="glass-strong rounded-2xl p-12 text-center">
            <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" 
                 style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }} />
            <p className="text-gray-400 mt-4 font-mono">LOADING CONTRACTS...</p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="glass-strong rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No Contracts Found</h3>
            <p className="text-gray-400">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredJobs.map((job, i) => (
              <div 
                key={job.id} 
                className="card-futuristic group animate-slideUp"
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`badge ${getStatusBadge(job.status)}`}>
                    {job.status}
                  </span>
                  <span className="text-xs text-gray-500 font-mono">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {job.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-3 mb-4">
                  {job.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
                  <div>
                    <p className="text-xl font-bold text-green-400 crypto-value">{formatUSDC(job.amountUSDC)}</p>
                    <p className="text-xs text-gray-500">BUDGET</p>
                  </div>
                  
                  <Link 
                    href={`/escrow/${job.id}`}
                    className="bg-gray-800 hover:bg-cyan-500 hover:text-black text-gray-300 font-bold text-sm py-2 px-4 rounded-lg transition-all"
                  >
                    View Details →
                  </Link>
                </div>
                
                <div className="mt-3 pt-3 border-t border-gray-700/50 flex items-center justify-between text-xs text-gray-500 font-mono">
                  <span>👤 {shortAddress(job.clientAddress)}</span>
                  <span>⏰ {new Date(job.deadline).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
