"use client";

import { useState, useEffect } from "react";
import { getTopFreelancers, getAllReviews } from "@/lib/reviews";
import { getAllJobs, JobStatus } from "@/lib/soroban";
import { formatUSDC } from "@/lib/usdc";
import Link from "next/link";

export default function LeaderboardPage() {
  const [topFreelancers, setTopFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("all");

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    setLoading(true);
    
    // Get top freelancers based on reviews
    const freelancers = await getTopFreelancers(10);
    
    // Add additional mock data for display
    const enhancedFreelancers = freelancers.map((f, index) => ({
      ...f,
      name: `Freelancer ${index + 1}`,
      earnings: Math.floor(Math.random() * 50000) + 5000,
      badge: index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : "⭐",
      level: index < 3 ? "Elite" : index < 6 ? "Pro" : "Rising",
      skills: getRandomSkills()
    }));

    // Add some demo data if we don't have enough
    while (enhancedFreelancers.length < 10) {
      const index = enhancedFreelancers.length;
      enhancedFreelancers.push({
        address: `GFREELANCER${index + 1}`,
        averageRating: Math.random() * 2 + 3,
        reviewCount: Math.floor(Math.random() * 20) + 1,
        completedJobs: Math.floor(Math.random() * 30) + 5,
        name: `Freelancer ${index + 1}`,
        earnings: Math.floor(Math.random() * 50000) + 5000,
        badge: "⭐",
        level: "Rising",
        skills: getRandomSkills()
      });
    }

    setTopFreelancers(enhancedFreelancers);
    setLoading(false);
  };

  const getRandomSkills = () => {
    const allSkills = ["React", "Node.js", "Python", "UI/UX", "Solidity", "TypeScript", "AWS", "Design"];
    const count = Math.floor(Math.random() * 3) + 2;
    const shuffled = allSkills.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const shortAddress = (addr) => addr ? `${addr.slice(0, 4)}...${addr.slice(-4)}` : "N/A";

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} className={`text-sm ${i < Math.round(rating) ? "text-yellow-400" : "text-gray-300"}`}>
        ★
      </span>
    ));
  };

  const getLevelColor = (level) => {
    switch (level) {
      case "Elite": return "bg-gradient-to-r from-amber-400 to-amber-600 text-white";
      case "Pro": return "bg-gradient-to-r from-violet-400 to-violet-600 text-white";
      default: return "bg-gradient-to-r from-blue-400 to-blue-600 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 animate-slideUp">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Leaderboard</h1>
                <p className="text-gray-500 text-sm">Top performing freelancers on the platform</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              {["all", "month", "week"].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    timeRange === range
                      ? "bg-blue-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {range === "all" ? "All Time" : range === "month" ? "This Month" : "This Week"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid md:grid-cols-3 gap-4">
          {loading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto" />
              </div>
            ))
          ) : (
            [topFreelancers[1], topFreelancers[0], topFreelancers[2]].map((freelancer, i) => {
              const position = i === 0 ? 2 : i === 1 ? 1 : 3;
              const isFirst = position === 1;
              return (
                <div 
                  key={freelancer?.address || i}
                  className={`bg-white rounded-2xl border shadow-sm p-6 text-center transition-all hover:shadow-lg animate-slideUp ${
                    isFirst ? "md:-mt-4 border-amber-200 ring-2 ring-amber-100" : "border-gray-200"
                  }`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="relative inline-block mb-4">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl ${
                      position === 1 ? "bg-gradient-to-br from-amber-100 to-amber-200" :
                      position === 2 ? "bg-gradient-to-br from-gray-100 to-gray-200" :
                      "bg-gradient-to-br from-amber-50 to-amber-100"
                    }`}>
                      {freelancer?.badge}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      position === 1 ? "bg-amber-500 text-white" :
                      position === 2 ? "bg-gray-400 text-white" :
                      "bg-amber-600 text-white"
                    }`}>
                      #{position}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 text-lg">{freelancer?.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{shortAddress(freelancer?.address)}</p>
                  
                  <div className="flex items-center justify-center gap-1 mb-3">
                    {renderStars(freelancer?.averageRating || 0)}
                    <span className="text-sm text-gray-600 ml-1">
                      ({freelancer?.reviewCount || 0})
                    </span>
                  </div>
                  
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getLevelColor(freelancer?.level)}`}>
                    {freelancer?.level}
                  </span>
                  
                  <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-xl font-bold text-gray-900">{freelancer?.completedJobs || 0}</p>
                      <p className="text-xs text-gray-500">Jobs Done</p>
                    </div>
                    <div>
                      <p className="text-xl font-bold text-green-600">{formatUSDC(freelancer?.earnings || 0)}</p>
                      <p className="text-xs text-gray-500">Earned</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Full Leaderboard */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Full Rankings</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {loading ? (
              Array(5).fill(0).map((_, i) => (
                <div key={i} className="p-4 animate-pulse">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-gray-200 rounded-full" />
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-1/4" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              topFreelancers.map((freelancer, index) => (
                <div 
                  key={freelancer.address}
                  className="p-4 hover:bg-gray-50 transition-colors animate-slideUp"
                  style={{ animationDelay: `${index * 0.03}s` }}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      index < 3 ? "bg-gradient-to-br from-amber-100 to-amber-200 text-amber-700" : "bg-gray-100 text-gray-600"
                    }`}>
                      {index + 1}
                    </div>
                    
                    {/* Avatar & Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900">{freelancer.name}</p>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getLevelColor(freelancer.level)}`}>
                          {freelancer.level}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-500">{shortAddress(freelancer.address)}</span>
                        <div className="flex gap-1">
                          {freelancer.skills?.slice(0, 3).map(skill => (
                            <span key={skill} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="flex items-center gap-6 text-right">
                      <div className="hidden md:block">
                        <div className="flex items-center justify-end gap-1">
                          {renderStars(freelancer.averageRating)}
                        </div>
                        <p className="text-xs text-gray-500">{freelancer.reviewCount} reviews</p>
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{freelancer.completedJobs}</p>
                        <p className="text-xs text-gray-500">Jobs</p>
                      </div>
                      <div>
                        <p className="font-bold text-green-600">{formatUSDC(freelancer.earnings)}</p>
                        <p className="text-xs text-gray-500">Earned</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
