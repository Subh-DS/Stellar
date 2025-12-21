"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/app/providers";
import WalletButton from "@/components/WalletButton";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [userType, setUserType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleQuickLogin = (role) => {
    setIsLoading(true);
    setUserType(role);
    
    setTimeout(() => {
      login(role);
      if (role === "client") {
        router.push("/client/dashboard");
      } else {
        router.push("/freelancer/dashboard");
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid bg-particles flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Main card */}
      <div className="glass-strong rounded-3xl p-8 w-full max-w-lg relative z-10 animate-slideUp overflow-hidden">
        {/* Top gradient line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
        
        {/* Scanner effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-full h-20 bg-gradient-to-b from-cyan-500/5 via-cyan-500/10 to-transparent animate-scan-line" 
               style={{ animation: 'scan-line 3s linear infinite' }} />
        </div>

        {/* Logo and branding */}
        <div className="text-center mb-8 relative">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 mb-4 shadow-lg animate-pulse-glow">
            <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Stellar <span className="text-gradient">Escrow</span>
          </h1>
          <p className="text-gray-400">
            The decentralized freelance marketplace
          </p>
        </div>

        {/* Role Selection */}
        <div className="space-y-4 mb-8">
          <p className="text-center text-xs font-bold uppercase tracking-wider text-gray-500">
            Choose how you want to use the platform
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Freelancer Option */}
            <Link
              href="/login/freelancer"
              className="group relative p-6 rounded-2xl border-2 border-gray-700 bg-gray-900/50 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/10 transition-all" />
              <div className="relative text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-4xl">💼</span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  Find Work
                </h3>
                <p className="text-cyan-500 text-sm font-bold mt-1">FREELANCER</p>
                <p className="text-gray-500 text-xs mt-2 line-clamp-2">
                  Browse jobs & get paid in USDC
                </p>
              </div>
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            {/* Client Option */}
            <Link
              href="/login/client"
              className="group relative p-6 rounded-2xl border-2 border-gray-700 bg-gray-900/50 hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/5 group-hover:to-pink-500/10 transition-all" />
              <div className="relative text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-600/20 border border-purple-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-4xl">🚀</span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                  Hire Talent
                </h3>
                <p className="text-purple-500 text-sm font-bold mt-1">CLIENT</p>
                <p className="text-gray-500 text-xs mt-2 line-clamp-2">
                  Post jobs & hire globally
                </p>
              </div>
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          </div>
        </div>

        {/* Quick Login Divider */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-700" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="px-4 text-gray-500 bg-transparent" style={{ backdropFilter: 'blur(10px)' }}>
              Or quick access
            </span>
          </div>
        </div>

        {/* Quick Login Buttons */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => handleQuickLogin("freelancer")}
            disabled={isLoading}
            className="py-3 px-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 font-bold hover:bg-cyan-500/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading && userType === "freelancer" ? (
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <>
                <span>💼</span> Demo Freelancer
              </>
            )}
          </button>
          <button
            onClick={() => handleQuickLogin("client")}
            disabled={isLoading}
            className="py-3 px-4 rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400 font-bold hover:bg-purple-500/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading && userType === "client" ? (
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <>
                <span>🚀</span> Demo Client
              </>
            )}
          </button>
        </div>

        {/* Wallet Connect */}
        <WalletButton />
        
        <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Secured by Stellar blockchain
        </p>

        {/* Features */}
        <div className="mt-8 pt-6 border-t border-gray-700">
          <div className="grid grid-cols-4 gap-3 text-center">
            {[
              { icon: "🔐", label: "Escrow" },
              { icon: "⚡", label: "2s Finality" },
              { icon: "💎", label: "Low Fees" },
              { icon: "🌐", label: "Global" }
            ].map((feature) => (
              <div key={feature.label} className="space-y-1">
                <div className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 flex items-center justify-center">
                  <span className="text-lg">{feature.icon}</span>
                </div>
                <div className="text-xs text-cyan-400 font-bold">{feature.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Network indicator */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          <span className="font-mono">STELLAR TESTNET • BLOCK #4,847,293</span>
        </div>
      </div>
    </div>
  );
}
