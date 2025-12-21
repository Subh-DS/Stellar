"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getAllJobs, JobStatus } from "@/lib/soroban";
import { formatUSDC } from "@/lib/usdc";
import Link from "next/link";

export default function AnalyticsPage() {
  const { walletAddress, role } = useApp();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("all");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const allJobs = await getAllJobs();
    setJobs(allJobs);
    setLoading(false);
  };

  const stats = {
    totalJobs: jobs.length,
    completedJobs: jobs.filter(j => j.status === JobStatus.COMPLETED).length,
    activeJobs: jobs.filter(j => j.status === JobStatus.ACTIVE).length,
    pendingJobs: jobs.filter(j => j.status === JobStatus.SUBMITTED).length,
    totalValue: jobs.reduce((sum, j) => sum + j.amountUSDC, 0),
    completedValue: jobs.filter(j => j.status === JobStatus.COMPLETED).reduce((sum, j) => sum + j.amountUSDC, 0),
    avgJobValue: jobs.length > 0 ? jobs.reduce((sum, j) => sum + j.amountUSDC, 0) / jobs.length : 0,
    successRate: jobs.length > 0 ? (jobs.filter(j => j.status === JobStatus.COMPLETED).length / jobs.length) * 100 : 0
  };

  const getWeeklyData = () => {
    const weeks = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const weekStart = new Date(now);
      weekStart.setDate(weekStart.getDate() - (i * 7));
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 7);
      
      const weekJobs = jobs.filter(j => {
        const created = new Date(j.createdAt);
        return created >= weekStart && created < weekEnd;
      });
      
      weeks.push({
        label: `W${7-i}`,
        jobs: weekJobs.length,
        value: weekJobs.reduce((sum, j) => sum + j.amountUSDC, 0)
      });
    }
    return weeks;
  };

  const weeklyData = getWeeklyData();
  const maxJobs = Math.max(...weeklyData.map(w => w.jobs), 1);
  const maxValue = Math.max(...weeklyData.map(w => w.value), 1);

  const categories = [
    { name: "Smart Contracts", count: Math.floor(stats.totalJobs * 0.35), color: "from-cyan-500 to-cyan-600" },
    { name: "Web3 Dev", count: Math.floor(stats.totalJobs * 0.25), color: "from-purple-500 to-purple-600" },
    { name: "DeFi", count: Math.floor(stats.totalJobs * 0.20), color: "from-green-500 to-green-600" },
    { name: "NFT", count: Math.floor(stats.totalJobs * 0.12), color: "from-pink-500 to-pink-600" },
    { name: "Other", count: Math.ceil(stats.totalJobs * 0.08), color: "from-gray-500 to-gray-600" }
  ];

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        
        {/* Header */}
        <div className="glass-strong rounded-2xl p-6 animate-slideUp relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <span className="text-3xl">📊</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Platform Analytics</h1>
                <p className="text-gray-400 text-sm">Real-time blockchain metrics</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {["all", "month", "week"].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                    timeRange === range
                      ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/25"
                      : "glass text-gray-400 hover:text-cyan-400"
                  }`}
                >
                  {range === "all" ? "ALL TIME" : range === "month" ? "30D" : "7D"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="glass-strong rounded-2xl p-12 text-center">
            <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" 
                 style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }} />
            <p className="text-gray-400 mt-4 font-mono">FETCHING ON-CHAIN DATA...</p>
          </div>
        ) : (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Contracts", value: stats.totalJobs, icon: "📜", color: "cyan", change: "+12.4%" },
                { label: "Completed", value: stats.completedJobs, icon: "✅", color: "green", change: "+8.2%" },
                { label: "Success Rate", value: `${stats.successRate.toFixed(1)}%`, icon: "🎯", color: "purple", change: "+2.1%" },
                { label: "Total Volume", value: formatUSDC(stats.totalValue), icon: "💎", color: "pink", change: "+15.7%" }
              ].map((metric, i) => (
                <div 
                  key={metric.label} 
                  className="stat-card animate-slideUp"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`stat-card-icon ${metric.color}`}>
                      {metric.icon}
                    </div>
                    <span className="text-xs font-bold text-green-400 bg-green-500/10 px-2 py-1 rounded-full border border-green-500/30">
                      {metric.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-white crypto-value">{metric.value}</p>
                  <p className="text-sm text-gray-500">{metric.label}</p>
                </div>
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Jobs Over Time Chart */}
              <div className="glass-strong rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <span className="text-cyan-400">📈</span> Contracts Deployed
                </h3>
                <div className="flex items-end justify-between gap-2 h-48">
                  {weeklyData.map((week, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex flex-col items-center justify-end h-40">
                        <div 
                          className="w-full bg-gradient-to-t from-cyan-500 to-cyan-400 rounded-t-lg transition-all duration-500 hover:from-cyan-400 hover:to-cyan-300 relative group"
                          style={{ 
                            height: `${(week.jobs / maxJobs) * 100}%`, 
                            minHeight: week.jobs > 0 ? '10px' : '2px',
                            boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)'
                          }}
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 px-2 py-1 rounded text-xs text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {week.jobs} jobs
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 font-mono">{week.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Volume Chart */}
              <div className="glass-strong rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <span className="text-green-400">💵</span> Transaction Volume
                </h3>
                <div className="flex items-end justify-between gap-2 h-48">
                  {weeklyData.map((week, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex flex-col items-center justify-end h-40">
                        <div 
                          className="w-full bg-gradient-to-t from-green-500 to-green-400 rounded-t-lg transition-all duration-500 hover:from-green-400 hover:to-green-300 relative group"
                          style={{ 
                            height: `${(week.value / maxValue) * 100}%`, 
                            minHeight: week.value > 0 ? '10px' : '2px',
                            boxShadow: '0 0 20px rgba(0, 255, 150, 0.3)'
                          }}
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 px-2 py-1 rounded text-xs text-green-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            ${week.value.toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 font-mono">{week.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Category Distribution & Platform Health */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Category Distribution */}
              <div className="glass-strong rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <span className="text-purple-400">🏷️</span> Contract Categories
                </h3>
                <div className="space-y-4">
                  {categories.map((cat, i) => (
                    <div key={cat.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-300">{cat.name}</span>
                        <span className="text-sm text-gray-500 font-mono">{cat.count} contracts</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                        <div 
                          className={`bg-gradient-to-r ${cat.color} h-3 rounded-full transition-all duration-500`}
                          style={{ 
                            width: `${stats.totalJobs > 0 ? (cat.count / stats.totalJobs) * 100 : 0}%`,
                            boxShadow: '0 0 10px rgba(0, 240, 255, 0.3)'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Platform Health */}
              <div className="glass-strong rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <span className="text-pink-400">⚡</span> Network Stats
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Avg Contract Value", value: formatUSDC(stats.avgJobValue), icon: "💎" },
                    { label: "Active Contracts", value: stats.activeJobs, icon: "⚡" },
                    { label: "Pending Review", value: stats.pendingJobs, icon: "⏳" },
                    { label: "Platform Fee (5%)", value: formatUSDC(stats.completedValue * 0.05), icon: "🏦" }
                  ].map((item) => (
                    <div key={item.label} className="glass rounded-xl p-4 border border-gray-700">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{item.icon}</span>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{item.label}</span>
                      </div>
                      <p className="text-xl font-bold text-white crypto-value">{item.value}</p>
                    </div>
                  ))}
                </div>
                
                {/* Network Status */}
                <div className="mt-4 p-4 glass rounded-xl border border-green-500/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></span>
                      <span className="text-green-400 font-bold">STELLAR TESTNET</span>
                    </div>
                    <span className="text-gray-500 font-mono text-sm">Block #4,847,293</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="glass-strong rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-yellow-400">🕐</span> Recent Transactions
              </h3>
              <div className="space-y-3">
                {jobs.slice(0, 5).map((job, i) => (
                  <div key={job.id} className="flex items-center justify-between p-4 glass rounded-xl border border-gray-700 hover:border-cyan-500/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        job.status === JobStatus.COMPLETED ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                        job.status === JobStatus.ACTIVE ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                        job.status === JobStatus.SUBMITTED ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                        'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      }`}>
                        {job.status === JobStatus.COMPLETED ? '✓' : 
                         job.status === JobStatus.ACTIVE ? '⚡' :
                         job.status === JobStatus.SUBMITTED ? '⏳' : '📜'}
                      </div>
                      <div>
                        <p className="font-medium text-white">{job.title}</p>
                        <p className="text-sm text-gray-500 font-mono">
                          {new Date(job.createdAt).toLocaleDateString()} • <span className="text-cyan-400">{job.status}</span>
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-bold text-green-400 crypto-value">{formatUSDC(job.amountUSDC)}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
