"use client";

import Link from "next/link";

export default function AboutPage() {
  const teamMembers = [
    { name: "Alex Johnson", role: "Project Lead", avatar: "👨‍💻" },
    { name: "Sarah Chen", role: "Blockchain Developer", avatar: "👩‍💻" },
    { name: "Michael Brown", role: "Frontend Developer", avatar: "👨‍🎨" },
    { name: "Emily Davis", role: "UI/UX Designer", avatar: "👩‍🎨" }
  ];

  const technologies = [
    { name: "Next.js 16", description: "React framework for production", icon: "⚛️" },
    { name: "Stellar Blockchain", description: "Fast, low-cost transactions", icon: "🌟" },
    { name: "Soroban Smart Contracts", description: "Secure escrow management", icon: "📜" },
    { name: "USDC Stablecoin", description: "Stable payment currency", icon: "💵" },
    { name: "Freighter Wallet", description: "Stellar wallet integration", icon: "🔐" },
    { name: "TailwindCSS", description: "Modern styling framework", icon: "🎨" }
  ];

  const milestones = [
    { date: "January 2024", title: "Project Inception", description: "Initial concept and research phase" },
    { date: "February 2024", title: "Smart Contract Development", description: "Escrow smart contracts on Soroban" },
    { date: "March 2024", title: "Frontend Development", description: "Built user interface with Next.js" },
    { date: "April 2024", title: "Testing & Integration", description: "Integrated wallet and tested on testnet" },
    { date: "May 2024", title: "Final Deployment", description: "University project submission" }
  ];

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 via-violet-600 to-purple-700 text-white py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            University Project 2024
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Stellar Escrow Platform
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            A decentralized freelance marketplace built on the Stellar blockchain, 
            featuring secure escrow payments and transparent job management.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/login" className="px-8 py-3 bg-white text-blue-600 font-bold rounded-xl hover:shadow-lg transition-all">
              Get Started
            </Link>
            <Link href="/jobs" className="px-8 py-3 bg-white/10 backdrop-blur text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all">
              View Jobs
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        
        {/* Project Overview */}
        <section className="animate-slideUp">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Project Overview</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              This platform addresses the trust problem in freelance work by using blockchain-based escrow.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                title: "The Problem", 
                icon: "❌", 
                color: "red",
                points: [
                  "Payment disputes between clients and freelancers",
                  "High fees on traditional platforms (20-30%)",
                  "Slow international payments",
                  "Lack of transparency in transactions"
                ]
              },
              { 
                title: "Our Solution", 
                icon: "✅", 
                color: "green",
                points: [
                  "Smart contract escrow for secure payments",
                  "Only 5% platform fee",
                  "Instant Stellar blockchain transactions",
                  "Full transparency with on-chain records"
                ]
              },
              { 
                title: "Key Benefits", 
                icon: "🚀", 
                color: "blue",
                points: [
                  "Trustless payment guarantee",
                  "Global access with crypto wallets",
                  "Dispute protection for both parties",
                  "Real-time payment status tracking"
                ]
              }
            ].map((section, i) => (
              <div key={section.title} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4 ${
                  section.color === 'red' ? 'bg-red-100' :
                  section.color === 'green' ? 'bg-green-100' : 'bg-blue-100'
                }`}>
                  {section.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className={`text-xs mt-1 ${
                        section.color === 'red' ? 'text-red-500' :
                        section.color === 'green' ? 'text-green-500' : 'text-blue-500'
                      }`}>●</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Escrow Works</h2>
            <p className="text-gray-600">Secure, transparent, and automated payment protection</p>
          </div>
          
          <div className="relative">
            {/* Connection line */}
            <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-violet-500 to-green-500" />
            
            <div className="grid md:grid-cols-4 gap-6 relative">
              {[
                { step: 1, title: "Client Posts Job", desc: "Creates job with budget and requirements", icon: "📝", color: "blue" },
                { step: 2, title: "Funds Locked", desc: "USDC deposited into smart contract escrow", icon: "🔒", color: "violet" },
                { step: 3, title: "Work Completed", desc: "Freelancer submits deliverables", icon: "✍️", color: "amber" },
                { step: 4, title: "Payment Released", desc: "Client approves, funds sent to freelancer", icon: "💸", color: "green" }
              ].map((item, i) => (
                <div key={item.step} className="relative animate-slideUp" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center shadow-sm">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl mx-auto mb-4 relative z-10 ${
                      item.color === 'blue' ? 'bg-blue-500' :
                      item.color === 'violet' ? 'bg-violet-500' :
                      item.color === 'amber' ? 'bg-amber-500' : 'bg-green-500'
                    }`}>
                      <span className="text-white font-bold">{item.step}</span>
                    </div>
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Technologies Used</h2>
            <p className="text-gray-600">Built with modern and robust technologies</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {technologies.map((tech, i) => (
              <div 
                key={tech.name}
                className="flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow animate-slideUp"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">
                  {tech.icon}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{tech.name}</p>
                  <p className="text-sm text-gray-500">{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Project Timeline */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Development Timeline</h2>
            <p className="text-gray-600">Our project journey from concept to completion</p>
          </div>
          
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-violet-500 to-green-500" />
            
            <div className="space-y-6">
              {milestones.map((milestone, i) => (
                <div 
                  key={milestone.date}
                  className="relative pl-20 animate-slideUp"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="absolute left-4 w-8 h-8 rounded-full bg-white border-4 border-blue-500 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <span className="text-sm font-medium text-blue-600">{milestone.date}</span>
                    <h3 className="text-lg font-bold text-gray-900 mt-1">{milestone.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-gray-600">The people behind this project</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <div 
                key={member.name}
                className="bg-white rounded-2xl border border-gray-200 p-6 text-center shadow-sm hover:shadow-lg transition-shadow animate-slideUp"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center text-4xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-gradient-to-r from-blue-500 to-violet-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Join our platform and experience secure, transparent freelance transactions powered by blockchain technology.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/login" className="px-8 py-3 bg-white text-blue-600 font-bold rounded-xl hover:shadow-lg transition-all">
              Create Account
            </Link>
            <Link href="/help" className="px-8 py-3 bg-white/10 text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all">
              Learn More
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
