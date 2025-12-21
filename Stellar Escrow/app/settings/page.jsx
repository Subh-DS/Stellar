"use client";

import { useState } from "react";
import { useApp } from "@/app/providers";
import Link from "next/link";

export default function SettingsPage() {
  const { walletAddress, role, logout } = useApp();
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    jobUpdates: true,
    payments: true,
    marketing: false
  });
  const [theme, setTheme] = useState("dark");
  const [currency, setCurrency] = useState("USD");

  const userAddress = walletAddress || (role === "client" ? "GCLIENT_DEMO_ADDRESS" : "GFREELANCER_DEMO_ADDRESS");
  const shortAddress = (addr) => addr ? `${addr.slice(0, 6)}...${addr.slice(-6)}` : "Not connected";

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        
        {/* Header */}
        <div className="glass-strong rounded-2xl p-6 animate-slideUp relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gray-500 via-purple-500 to-gray-500" />
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-600 to-purple-600 flex items-center justify-center shadow-lg">
              <span className="text-3xl">⚙️</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Settings</h1>
              <p className="text-gray-400 text-sm">Manage your account preferences</p>
            </div>
          </div>
        </div>

        {/* Account Section */}
        <div className="glass-strong rounded-2xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-cyan-400">👤</span> Account
          </h2>
          
          <div className="grid gap-4">
            <div className="glass rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Wallet Address</p>
                <p className="font-mono text-white">{shortAddress(userAddress)}</p>
              </div>
              <button 
                onClick={() => navigator.clipboard.writeText(userAddress)}
                className="btn-outline text-sm"
              >
                📋 Copy
              </button>
            </div>
            
            <div className="glass rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Role</p>
                <p className={`font-bold ${role === 'client' ? 'text-purple-400' : 'text-cyan-400'}`}>
                  {role?.toUpperCase() || 'NOT SET'}
                </p>
              </div>
              <Link href="/login" className="btn-outline text-sm">
                Switch Role
              </Link>
            </div>
            
            <div className="glass rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Network</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-green-400 font-bold">STELLAR TESTNET</span>
                </div>
              </div>
              <span className="text-xs text-gray-500 font-mono">horizon-testnet.stellar.org</span>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-strong rounded-2xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-yellow-400">🔔</span> Notifications
          </h2>
          
          <div className="space-y-3">
            {[
              { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
              { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
              { key: 'jobUpdates', label: 'Job Updates', desc: 'When job status changes' },
              { key: 'payments', label: 'Payment Alerts', desc: 'When you receive payments' },
              { key: 'marketing', label: 'Marketing', desc: 'News and promotional content' }
            ].map(({ key, label, desc }) => (
              <div key={key} className="glass rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">{label}</p>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
                <button
                  onClick={() => setNotifications({ ...notifications, [key]: !notifications[key] })}
                  className={`w-12 h-7 rounded-full transition-colors relative ${
                    notifications[key] ? 'bg-cyan-500' : 'bg-gray-700'
                  }`}
                >
                  <span className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                    notifications[key] ? 'left-6' : 'left-1'
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="glass-strong rounded-2xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-purple-400">🎨</span> Preferences
          </h2>
          
          <div className="grid gap-4">
            <div className="glass rounded-xl p-4">
              <p className="font-medium text-white mb-3">Theme</p>
              <div className="flex gap-3">
                {['dark', 'light', 'system'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`px-4 py-2 rounded-lg font-bold transition-all ${
                      theme === t
                        ? 'bg-cyan-500 text-black'
                        : 'glass text-gray-400 hover:text-white'
                    }`}
                  >
                    {t === 'dark' ? '🌙' : t === 'light' ? '☀️' : '💻'} {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="glass rounded-xl p-4">
              <p className="font-medium text-white mb-3">Display Currency</p>
              <div className="flex gap-3">
                {['USD', 'EUR', 'BTC'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`px-4 py-2 rounded-lg font-bold transition-all ${
                      currency === c
                        ? 'bg-cyan-500 text-black'
                        : 'glass text-gray-400 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="glass-strong rounded-2xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-green-400">🔐</span> Security
          </h2>
          
          <div className="grid gap-4">
            <div className="glass rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Two-Factor Authentication</p>
                <p className="text-sm text-gray-500">Add an extra layer of security</p>
              </div>
              <button className="btn-outline text-sm">
                Enable
              </button>
            </div>
            
            <div className="glass rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Export Transaction History</p>
                <p className="text-sm text-gray-500">Download as CSV or PDF</p>
              </div>
              <button className="btn-outline text-sm">
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="glass-strong rounded-2xl p-6 border border-red-500/30 space-y-4">
          <h2 className="text-lg font-bold text-red-400 flex items-center gap-2">
            <span>⚠️</span> Danger Zone
          </h2>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-white">Disconnect Wallet</p>
              <p className="text-sm text-gray-500">Log out and disconnect your wallet</p>
            </div>
            <button 
              onClick={logout}
              className="px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg font-bold hover:bg-red-500/20 transition-all"
            >
              Disconnect
            </button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
          <Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link>
          <Link href="/help" className="hover:text-cyan-400 transition-colors">Help</Link>
          <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  );
}
