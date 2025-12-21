"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import WalletButton from "./WalletButton";
import { getUnreadNotificationCount } from "@/lib/notifications";
import { getUnreadCount } from "@/lib/messages";

export default function Navbar() {
  const { role, logout, walletAddress } = useApp();
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [unreadNotifs, setUnreadNotifs] = useState(0);
  const [unreadMessages, setUnreadMessages] = useState(0);
  
  const userAddress = walletAddress || (role === "client" ? "GCLIENT_DEMO_ADDRESS" : "GFREELANCER_DEMO_ADDRESS");

  useEffect(() => {
    if (role) {
      loadCounts();
    }
  }, [role, userAddress]);

  const loadCounts = async () => {
    const [notifCount, msgCount] = await Promise.all([
      getUnreadNotificationCount(userAddress),
      getUnreadCount(userAddress)
    ]);
    setUnreadNotifs(notifCount);
    setUnreadMessages(msgCount);
  };

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg group-hover:shadow-cyan-500/25">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-white hidden sm:block">
              Stellar <span className="text-gradient">Escrow</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {role === "client" && (
              <>
                <NavLink href="/client/dashboard">Dashboard</NavLink>
                <NavLink href="/jobs">Jobs</NavLink>
                <NavLink href="/wallet">Wallet</NavLink>
              </>
            )}
            {role === "freelancer" && (
              <>
                <NavLink href="/freelancer/dashboard">Dashboard</NavLink>
                <NavLink href="/jobs">Find Work</NavLink>
                <NavLink href="/wallet">Wallet</NavLink>
                <NavLink href="/portfolio">Portfolio</NavLink>
              </>
            )}
            {role && (
              <>
                <NavLink href="/analytics">Analytics</NavLink>
                <NavLink href="/leaderboard">🏆</NavLink>
              </>
            )}
            {!role && (
              <>
                <NavLink href="/about">About</NavLink>
                <NavLink href="/help">Help</NavLink>
              </>
            )}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Transactions */}
            {role && (
              <Link
                href="/transactions"
                className="p-2.5 rounded-lg text-gray-400 hover:text-green-400 hover:bg-green-500/10 transition-all hidden md:flex"
                title="Transactions"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </Link>
            )}

            {/* Messages Icon */}
            {role && (
              <Link
                href="/messages"
                className="relative p-2.5 rounded-lg text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all"
                title="Messages"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                {unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-cyan-500 text-black text-xs font-bold rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/50">
                    {unreadMessages}
                  </span>
                )}
              </Link>
            )}

            {/* Notifications Icon */}
            {role && (
              <Link
                href="/notifications"
                className="relative p-2.5 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-all"
                title="Notifications"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-purple-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50">
                    {unreadNotifs}
                  </span>
                )}
              </Link>
            )}

            {/* Profile Icon */}
            {role && (
              <Link
                href="/profile"
                className="p-2.5 rounded-lg text-gray-400 hover:text-pink-400 hover:bg-pink-500/10 transition-all"
                title="Profile"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>
            )}

            {/* More Menu */}
            {role && (
              <div className="relative">
                <button
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className="p-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                  title="More"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                
                {showMoreMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowMoreMenu(false)} />
                    <div className="absolute right-0 mt-2 w-64 glass-strong rounded-xl shadow-2xl border border-cyan-500/20 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-700">
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Navigation</p>
                      </div>
                      
                      <Link href="/wallet" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all" onClick={() => setShowMoreMenu(false)}>
                        <span>💎</span> Wallet
                      </Link>
                      <Link href="/transactions" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all" onClick={() => setShowMoreMenu(false)}>
                        <span>📜</span> Transactions
                      </Link>
                      <Link href="/saved" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all" onClick={() => setShowMoreMenu(false)}>
                        <span>🔖</span> Saved Jobs
                      </Link>
                      <Link href="/disputes" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all" onClick={() => setShowMoreMenu(false)}>
                        <span>⚖️</span> Disputes
                      </Link>
                      
                      <div className="px-4 py-2 border-t border-b border-gray-700 mt-2">
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Support</p>
                      </div>
                      
                      <Link href="/about" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all" onClick={() => setShowMoreMenu(false)}>
                        <span>ℹ️</span> About
                      </Link>
                      <Link href="/help" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all" onClick={() => setShowMoreMenu(false)}>
                        <span>❓</span> Help & FAQ
                      </Link>
                      <Link href="/settings" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all" onClick={() => setShowMoreMenu(false)}>
                        <span>⚙️</span> Settings
                      </Link>
                      
                      <div className="px-4 py-2 border-t border-gray-700 mt-2">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                          <span className="text-green-400 font-mono text-xs">STELLAR TESTNET</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => { logout(); setShowMoreMenu(false); }}
                        className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 w-full text-left transition-all"
                      >
                        <span>🚪</span> Disconnect Wallet
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Role Badge */}
            {role && (
              <div className={`hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
                role === "client" 
                  ? "bg-purple-500/10 text-purple-400 border-purple-500/30" 
                  : "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
              }`}>
                <span className={`w-2 h-2 rounded-full ${role === "client" ? "bg-purple-400" : "bg-cyan-400"} animate-pulse`} />
                {role}
              </div>
            )}

            {/* Wallet */}
            <div className="ml-2">
              <WalletButton />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, children }) {
  return (
    <Link 
      href={href} 
      className="px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200"
    >
      {children}
    </Link>
  );
}
