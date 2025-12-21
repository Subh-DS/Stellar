"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getPortfolio, updatePortfolio, addProject } from "@/lib/portfolio";
import { getAverageRating, getUserReviews } from "@/lib/reviews";
import Link from "next/link";

export default function PortfolioPage() {
  const { walletAddress, role } = useApp();
  const [portfolio, setPortfolio] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [showAddProject, setShowAddProject] = useState(false);

  const userAddress = walletAddress || "GFREELANCER_DEMO_ADDRESS";

  useEffect(() => {
    loadData();
  }, [userAddress]);

  const loadData = async () => {
    setLoading(true);
    const [portfolioData, userReviews] = await Promise.all([
      getPortfolio(userAddress),
      getUserReviews(userAddress)
    ]);
    setPortfolio(portfolioData);
    setReviews(userReviews);
    setLoading(false);
  };

  const avgRating = portfolio?.completedProjects > 0 ? 4.8 : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-radial bg-grid flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" 
               style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }} />
          <p className="text-gray-400 mt-4 font-mono">LOADING PORTFOLIO...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        
        {/* Profile Header */}
        <div className="glass-strong rounded-2xl p-8 animate-slideUp relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Avatar */}
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <span className="text-6xl">👨‍💻</span>
              </div>
              <div className={`mt-3 px-4 py-1 rounded-full text-xs font-bold ${
                portfolio?.availability === 'available'
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
              }`}>
                {portfolio?.availability === 'available' ? '🟢 AVAILABLE' : '🟡 BUSY'}
              </div>
            </div>
            
            {/* Info */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white mb-2">
                Blockchain Developer
              </h1>
              <p className="text-gray-400 text-sm mb-4">{portfolio?.bio}</p>
              
              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mb-4">
                {[
                  { label: "Projects", value: portfolio?.completedProjects || 0, icon: "📦" },
                  { label: "Earnings", value: `$${((portfolio?.totalEarnings || 0) / 1000).toFixed(0)}K`, icon: "💰" },
                  { label: "Rating", value: avgRating.toFixed(1), icon: "⭐" },
                  { label: "Rate", value: `$${portfolio?.hourlyRate || 0}/hr`, icon: "💵" }
                ].map((stat) => (
                  <div key={stat.label} className="glass rounded-xl p-3 text-center">
                    <span className="text-xl">{stat.icon}</span>
                    <p className="text-lg font-bold text-white mt-1">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {portfolio?.skills?.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm rounded-lg font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex flex-col gap-2">
              <button className="btn-gradient">✉️ Contact</button>
              <button className="btn-outline">📋 Hire Me</button>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">💼</span> Portfolio Projects
            </h2>
            <button
              onClick={() => setShowAddProject(true)}
              className="btn-outline text-sm"
            >
              + Add Project
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio?.projects?.map((project, i) => (
              <div 
                key={project.id}
                className="card-futuristic group animate-slideUp"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {/* Project Image Placeholder */}
                <div className="w-full h-40 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 mb-4 flex items-center justify-center border border-gray-700">
                  <span className="text-4xl opacity-50">🖼️</span>
                </div>
                
                <span className="text-xs text-purple-400 font-bold uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-1 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mt-3">
                  {project.technologies?.slice(0, 3).map((tech) => (
                    <span 
                      key={tech}
                      className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies?.length > 3 && (
                    <span className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-700/50 flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {new Date(project.completedAt).toLocaleDateString()}
                  </span>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors"
                  >
                    View Project →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        {portfolio?.certifications?.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-yellow-400">🏆</span> Certifications
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {portfolio.certifications.map((cert, i) => (
                <div key={i} className="glass rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center">
                    <span className="text-xl">📜</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">{cert.name}</p>
                    <p className="text-sm text-gray-400">{cert.issuer} • {cert.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-green-400">⭐</span> Client Reviews
          </h2>
          
          {reviews.length === 0 ? (
            <div className="glass-strong rounded-xl p-8 text-center">
              <span className="text-4xl">📝</span>
              <p className="text-gray-400 mt-2">No reviews yet</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {reviews.slice(0, 4).map((review, i) => (
                <div key={i} className="glass rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, j) => (
                        <span key={j} className={j < review.rating ? 'text-yellow-400' : 'text-gray-600'}>
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm">{review.comment}</p>
                  <p className="text-xs text-gray-500 mt-2">For: {review.jobTitle}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
