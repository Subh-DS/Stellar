"use client";

import Link from "next/link";
import { useApp } from "@/app/providers";
import WalletButton from "@/components/WalletButton";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const { isAuthenticated, role, isLoading } = useApp();
  const router = useRouter();
  const [liveStats, setLiveStats] = useState({
    volume: 10847523,
    transactions: 5234,
    activeUsers: 2847
  });

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push(role === "client" ? "/client/dashboard" : "/freelancer/dashboard");
    }
  }, [isAuthenticated, isLoading, role, router]);

  // Simulate live ticker updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        volume: prev.volume + Math.floor(Math.random() * 1000),
        transactions: prev.transactions + Math.floor(Math.random() * 3),
        activeUsers: prev.activeUsers + (Math.random() > 0.5 ? 1 : 0)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-radial bg-grid">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" 
               style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }} />
          <p className="text-cyan-400 font-mono animate-pulse">INITIALIZING...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid bg-particles">
      {/* Network Status Bar */}
      <div className="bg-black/50 border-b border-cyan-500/20 py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <div className="network-status">
              <span className="dot"></span>
              STELLAR TESTNET
            </div>
            <span className="text-gray-400 font-mono">Block: #4,847,293</span>
          </div>
          <div className="flex items-center gap-6 text-gray-400">
            <span className="font-mono">XLM: <span className="text-green-400">$0.12</span></span>
            <span className="font-mono">USDC: <span className="text-cyan-400">$1.00</span></span>
            <span className="font-mono">Gas: <span className="text-purple-400">0.00001 XLM</span></span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Animated Logo */}
          <div className="mb-8 animate-float">
            <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg animate-pulse-glow">
              <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-sm font-semibold mb-8 animate-neon-flicker">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            <span className="text-cyan-400 uppercase tracking-wider">Powered by Stellar Blockchain</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Decentralized</span>
            <br />
            <span className="text-gradient animate-glow-pulse">Freelance Escrow</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
            Trustless smart contract escrow for the future of work. 
            <span className="text-cyan-400"> Instant payments</span>, 
            <span className="text-purple-400"> zero disputes</span>, 
            <span className="text-green-400"> complete transparency</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/login" className="btn-gradient text-lg px-10 py-4 w-full sm:w-auto">
              🚀 Launch App
            </Link>
            <Link href="/jobs" className="btn-outline text-lg px-10 py-4 w-full sm:w-auto">
              🔍 Explore Jobs
            </Link>
          </div>

          {/* Live Stats Ticker */}
          <div className="glass rounded-2xl p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-3 gap-8">
              {[
                { label: "Total Volume", value: `$${(liveStats.volume / 1000000).toFixed(2)}M`, icon: "💎", change: "+12.4%" },
                { label: "Transactions", value: liveStats.transactions.toLocaleString(), icon: "⚡", change: "+8.2%" },
                { label: "Active Users", value: liveStats.activeUsers.toLocaleString(), icon: "👥", change: "+15.7%" }
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <p className="text-2xl font-bold text-white crypto-value">{stat.value}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</p>
                  <p className="text-xs text-green-400 font-mono mt-1">{stat.change}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why <span className="text-gradient">Stellar Escrow</span>?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Built on next-generation blockchain technology for maximum security and efficiency
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🔐",
                title: "Smart Contract Escrow",
                description: "Funds locked in immutable Soroban smart contracts until work is verified and approved.",
                color: "cyan",
                stats: "100% Secure"
              },
              {
                icon: "⚡",
                title: "2-Second Finality",
                description: "Near-instant transaction confirmation on Stellar's high-performance network.",
                color: "purple",
                stats: "~2s Avg"
              },
              {
                icon: "💰",
                title: "0.00001 XLM Fees",
                description: "Negligible gas fees mean more money in your pocket. Save up to 95% vs traditional platforms.",
                color: "green",
                stats: "~$0.0001"
              },
              {
                icon: "🌐",
                title: "Global Access",
                description: "No bank account needed. Connect your wallet and start earning or hiring instantly.",
                color: "orange",
                stats: "150+ Countries"
              },
              {
                icon: "📊",
                title: "On-Chain Transparency",
                description: "Every transaction recorded on the blockchain. Full audit trail and accountability.",
                color: "pink",
                stats: "Immutable"
              },
              {
                icon: "⚖️",
                title: "Dispute Protection",
                description: "Built-in deadline enforcement and fair resolution mechanisms protect both parties.",
                color: "yellow",
                stats: "0.1% Disputes"
              }
            ].map((feature, i) => (
              <div 
                key={feature.title} 
                className="card-futuristic group animate-slideUp"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4 stat-card-icon ${feature.color}`}>
                  {feature.icon}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                </div>
                <p className="text-gray-400 text-sm mb-4">{feature.description}</p>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${
                  feature.color === 'cyan' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' :
                  feature.color === 'purple' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30' :
                  feature.color === 'green' ? 'bg-green-500/10 text-green-400 border border-green-500/30' :
                  feature.color === 'orange' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30' :
                  feature.color === 'pink' ? 'bg-pink-500/10 text-pink-400 border border-pink-500/30' :
                  'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30'
                }`}>
                  {feature.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Simple, secure, and trustless escrow flow
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* For Clients */}
            <div className="glass-strong rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                  <span className="text-2xl">👔</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">For Clients</h3>
                  <p className="text-purple-400 text-sm">Hire with confidence</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { step: 1, title: "Post Job", desc: "Define scope and lock USDC in escrow", icon: "📝" },
                  { step: 2, title: "Fund Escrow", desc: "Smart contract holds funds securely", icon: "🔒" },
                  { step: 3, title: "Approve Work", desc: "Release payment upon satisfaction", icon: "✅" }
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4 p-3 rounded-lg bg-purple-500/5 border border-purple-500/10">
                    <div className="w-10 h-10 rounded-lg bg-purple-500 text-white flex items-center justify-center font-bold shrink-0">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-white flex items-center gap-2">
                        <span>{item.icon}</span> {item.title}
                      </p>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* For Freelancers */}
            <div className="glass-strong rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
                  <span className="text-2xl">💼</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">For Freelancers</h3>
                  <p className="text-cyan-400 text-sm">Get paid instantly</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { step: 1, title: "Find Work", desc: "Browse funded jobs with guaranteed pay", icon: "🔍" },
                  { step: 2, title: "Deliver Work", desc: "Complete project before deadline", icon: "🎨" },
                  { step: 3, title: "Get Paid", desc: "Instant USDC transfer on approval", icon: "💸" }
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4 p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500 text-black flex items-center justify-center font-bold shrink-0">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-white flex items-center gap-2">
                        <span>{item.icon}</span> {item.title}
                      </p>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="py-16 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-500 text-sm uppercase tracking-wider mb-8">Built With</p>
          <div className="flex items-center justify-center gap-12 flex-wrap">
            {[
              { name: "Stellar", icon: "⭐" },
              { name: "Soroban", icon: "📜" },
              { name: "USDC", icon: "💵" },
              { name: "Next.js", icon: "⚛️" },
              { name: "Freighter", icon: "🔐" }
            ].map((tech) => (
              <div key={tech.name} className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors">
                <span className="text-2xl">{tech.icon}</span>
                <span className="font-semibold">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="glass-strong rounded-3xl p-12 text-center relative overflow-hidden">
            {/* Animated border */}
            <div className="absolute inset-0 rounded-3xl border border-cyan-500/30" />
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Join the Future?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Connect your wallet and start earning in the decentralized economy
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/login" className="btn-gradient text-lg px-12 py-4">
                🔗 Connect Wallet
              </Link>
            </div>
            <p className="text-gray-500 text-sm mt-6">
              No sign-up required • Just connect and go
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-cyan-500/10 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">
                Stellar <span className="text-gradient">Escrow</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="font-mono">All systems operational</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-400">
              <Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link>
              <Link href="/help" className="hover:text-cyan-400 transition-colors">Help</Link>
              <a href="#" className="hover:text-cyan-400 transition-colors">GitHub</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Discord</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            <p>© 2024 Stellar Escrow • Built on Stellar Network • University Project</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
