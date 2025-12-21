"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getFreelancerJobs, JobStatus } from "@/lib/soroban";
import { getUSDCBalance, formatUSDC } from "@/lib/usdc";
import { getFreelancerReviews, getFreelancerRating } from "@/lib/reviews";
import Link from "next/link";

export default function ProfilePage() {
  const { walletAddress, role } = useApp();
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState({ average: 0, count: 0 });
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const userAddress = walletAddress || (role === "client" ? "GCLIENT_DEMO_ADDRESS" : "GFREELANCER_DEMO_ADDRESS");
  const shortAddress = (addr) => addr ? `${addr.slice(0, 4)}...${addr.slice(-4)}` : "N/A";

  useEffect(() => {
    loadProfile();
  }, [userAddress]);

  const loadProfile = async () => {
    setLoading(true);
    
    // Simulated profile data (would come from database in production)
    const profileData = {
      address: userAddress,
      name: role === "client" ? "John Client" : "Sarah Freelancer",
      title: role === "client" ? "Business Owner" : "Full Stack Developer",
      bio: role === "client" 
        ? "Entrepreneur looking for talented freelancers to help build amazing products."
        : "Passionate developer with 5+ years of experience in web and mobile development. Specialized in React, Node.js, and blockchain technologies.",
      skills: role === "freelancer" ? ["React", "Node.js", "TypeScript", "Solidity", "UI/UX Design"] : [],
      location: "San Francisco, CA",
      memberSince: "January 2024",
      completedJobs: 0,
      totalEarnings: 0
    };

    const [userJobs, userBalance, userReviews, userRating] = await Promise.all([
      getFreelancerJobs(userAddress),
      getUSDCBalance(userAddress),
      getFreelancerReviews(userAddress),
      getFreelancerRating(userAddress)
    ]);

    profileData.completedJobs = userJobs.filter(j => j.status === JobStatus.COMPLETED).length;
    profileData.totalEarnings = userJobs
      .filter(j => j.status === JobStatus.COMPLETED)
      .reduce((sum, j) => sum + (j.payment?.freelancerAmount || 0), 0);

    setProfile(profileData);
    setJobs(userJobs);
    setReviews(userReviews);
    setRating(userRating);
    setBalance(userBalance);
    setLoading(false);
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} className={`text-lg ${i < Math.round(rating) ? "text-yellow-400" : "text-gray-300"}`}>
        ★
      </span>
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-radial bg-grid flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        
        {/* Profile Header */}
        <div className="glass-strong rounded-2xl overflow-hidden animate-slideUp relative">
          {/* Top accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
          
          {/* Cover */}
          <div className="h-32 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-600" />
          
          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-12">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 border-4 border-gray-900 shadow-lg flex items-center justify-center text-3xl">
                {role === "client" ? "👔" : "💼"}
              </div>
              
              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-white">{profile?.name}</h1>
                    <p className="text-gray-400">{profile?.title}</p>
                    <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        📍 {profile?.location}
                      </span>
                      <span className="flex items-center gap-1">
                        📅 Member since {profile?.memberSince}
                      </span>
                    </div>
                  </div>
                  
                  {role === "freelancer" && (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {renderStars(rating.average)}
                      </div>
                      <span className="text-gray-400 font-medium">
                        {rating.average.toFixed(1)} ({rating.count} reviews)
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Wallet Info */}
            <div className="mt-6 flex items-center gap-4 p-4 glass rounded-xl border border-cyan-500/20">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                <span className="text-lg">🔗</span>
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Wallet Address</p>
                <p className="font-mono text-white">{userAddress}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Balance</p>
                <p className="text-xl font-bold text-green-400 crypto-value">{formatUSDC(balance)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Jobs Completed", value: profile?.completedJobs || 0, icon: "✅", color: "green" },
            { label: "Total Earnings", value: formatUSDC(profile?.totalEarnings || 0), icon: "💰", color: "amber" },
            { label: "Active Jobs", value: jobs.filter(j => j.status === JobStatus.ACTIVE).length, icon: "⚡", color: "violet" },
            { label: "Success Rate", value: jobs.length > 0 ? `${((profile?.completedJobs / jobs.length) * 100).toFixed(0)}%` : "N/A", icon: "🎯", color: "blue" }
          ].map((stat, i) => (
            <div 
              key={stat.label}
              className="stat-card animate-slideUp"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className={`stat-card-icon ${stat.color}`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-white crypto-value">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="glass-strong rounded-2xl overflow-hidden">
          <div className="border-b border-gray-700">
            <div className="flex gap-1 p-2">
              {["overview", "jobs", "reviews"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all capitalize ${
                    activeTab === tab
                      ? "bg-cyan-500 text-black"
                      : "text-gray-400 hover:bg-white/5 hover:text-cyan-400"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Bio */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">About</h3>
                  <p className="text-gray-400 leading-relaxed">{profile?.bio}</p>
                </div>

                {/* Skills */}
                {role === "freelancer" && profile?.skills?.length > 0 && (
                  <div>
                    <h3 className="text-lg font-bold text-white mb-3">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "jobs" && (
              <div className="space-y-4">
                {jobs.length === 0 ? (
                  <div className="text-center py-12">
                    <span className="text-4xl block mb-3">📋</span>
                    <p className="text-gray-400">No jobs yet</p>
                  </div>
                ) : (
                  jobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-4 glass rounded-xl border border-gray-700/50">
                      <div>
                        <p className="font-medium text-white">{job.title}</p>
                        <p className="text-sm text-gray-500">{new Date(job.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          job.status === JobStatus.COMPLETED ? "bg-green-500/20 text-green-400 border border-green-500/30" :
                          job.status === JobStatus.ACTIVE ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" :
                          "bg-gray-500/20 text-gray-400 border border-gray-500/30"
                        }`}>
                          {job.status}
                        </span>
                        <p className="font-bold text-green-400 crypto-value">{formatUSDC(job.amountUSDC)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <div className="text-center py-12">
                    <span className="text-4xl block mb-3">⭐</span>
                    <p className="text-gray-400">No reviews yet</p>
                  </div>
                ) : (
                  reviews.map((review) => (
                    <div key={review.id} className="p-4 glass rounded-xl border border-gray-700/50">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-white">{review.jobTitle}</p>
                          <p className="text-sm text-gray-500">
                            by {shortAddress(review.clientAddress)} • {new Date(review.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center">
                          {renderStars(review.rating)}
                        </div>
                      </div>
                      <p className="text-gray-400 mt-2">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
