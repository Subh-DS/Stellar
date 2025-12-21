"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/app/providers";
import WalletButton from "@/components/WalletButton";
import Link from "next/link";

export default function FreelancerLoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    displayName: "",
    stellarId: "",
    skills: ""
  });
  const [showStellarId, setShowStellarId] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (showStellarId && formData.stellarId && !formData.stellarId.startsWith("G")) {
      newErrors.stellarId = "Stellar ID must start with 'G'";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      login("freelancer");
      router.push("/freelancer/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid bg-particles flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Main card */}
      <div className="glass-strong rounded-3xl p-8 w-full max-w-md relative z-10 animate-slideUp overflow-hidden">
        {/* Top gradient line - Cyan for Freelancer */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500" />
        
        {/* Scanner effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-full h-20 bg-gradient-to-b from-cyan-500/5 via-cyan-500/10 to-transparent animate-scan-line" 
               style={{ animation: 'scan-line 3s linear infinite' }} />
        </div>

        {/* Back button */}
        <Link href="/login" className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 mb-6 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Role Selection
        </Link>

        {/* Logo and branding */}
        <div className="text-center mb-6 relative">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-3 shadow-lg animate-pulse-glow">
            <span className="text-3xl">💼</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">
            Freelancer <span className="text-gradient">Login</span>
          </h1>
          <p className="text-gray-400 text-sm">
            Secure access to find jobs & get paid in crypto
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Display Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Display Name
            </label>
            <input
              type="text"
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              placeholder="Your professional name"
              className="input-futuristic"
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Email Address <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`input-futuristic ${errors.email ? 'border-red-500' : ''}`}
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Password <span className="text-red-400">*</span>
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className={`input-futuristic ${errors.password ? 'border-red-500' : ''}`}
            />
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
          </div>

          {/* Skills */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Primary Skills
            </label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g., React, Solidity, UI/UX"
              className="input-futuristic"
            />
          </div>

          {/* Stellar ID Toggle */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowStellarId(!showStellarId)}
              className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <svg className={`w-4 h-4 transition-transform ${showStellarId ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              {showStellarId ? 'Hide' : 'Add'} Stellar Wallet ID (Optional)
            </button>
          </div>

          {/* Stellar ID Input */}
          {showStellarId && (
            <div className="animate-slideUp">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Stellar Public Key
              </label>
              <input
                type="text"
                name="stellarId"
                value={formData.stellarId}
                onChange={handleChange}
                placeholder="GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
                className={`input-futuristic font-mono text-sm ${errors.stellarId ? 'border-red-500' : ''}`}
              />
              {errors.stellarId && <p className="text-red-400 text-xs mt-1">{errors.stellarId}</p>}
              <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Your 56-character public key to receive USDC payments
              </p>
            </div>
          )}

          {/* Wallet Connect Section */}
          <div className="space-y-3 pt-3">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="px-4 text-gray-500 bg-transparent" style={{ backdropFilter: 'blur(10px)' }}>
                  Or connect wallet directly
                </span>
              </div>
            </div>

            <WalletButton />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg py-4 rounded-xl disabled:opacity-50 hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                AUTHENTICATING...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <span>🔐</span> SECURE LOGIN
              </span>
            )}
          </button>

          {/* Forgot password & Register */}
          <div className="flex items-center justify-between text-sm pt-2">
            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
              Forgot password?
            </a>
            <a href="#" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
              Create Account →
            </a>
          </div>
        </form>

        {/* Security Badge */}
        <div className="mt-6 pt-4 border-t border-gray-700 flex items-center justify-center gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>SSL Secured</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span>Stellar Testnet</span>
          </div>
        </div>
      </div>
    </div>
  );
}
