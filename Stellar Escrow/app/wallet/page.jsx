"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getUSDCBalance, getEscrowLocked, formatUSDC, addTestFunds } from "@/lib/usdc";
import { getTransactionStats } from "@/lib/transactions";
import { getAllPrices } from "@/lib/prices";
import Link from "next/link";

export default function WalletPage() {
  const { walletAddress, role } = useApp();
  const [balance, setBalance] = useState(0);
  const [escrowLocked, setEscrowLocked] = useState(0);
  const [txStats, setTxStats] = useState(null);
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [showDeposit, setShowDeposit] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");

  const userAddress = walletAddress || (role === "client" ? "GCLIENT_DEMO_ADDRESS" : "GFREELANCER_DEMO_ADDRESS");
  const shortAddress = (addr) => addr ? `${addr.slice(0, 6)}...${addr.slice(-6)}` : "Not connected";

  useEffect(() => {
    loadData();
  }, [userAddress]);

  const loadData = async () => {
    setLoading(true);
    const [usdcBalance, locked, stats] = await Promise.all([
      getUSDCBalance(userAddress),
      getEscrowLocked(userAddress),
      getTransactionStats(userAddress)
    ]);
    setBalance(usdcBalance);
    setEscrowLocked(locked);
    setTxStats(stats);
    setPrices(getAllPrices());
    setLoading(false);
  };

  const handleAddFunds = async () => {
    const amount = parseFloat(depositAmount) || 500;
    await addTestFunds(userAddress, amount);
    setDepositAmount("");
    setShowDeposit(false);
    loadData();
  };

  const totalValue = balance + escrowLocked;

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        
        {/* Header */}
        <div className="glass-strong rounded-2xl p-6 animate-slideUp relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-cyan-500 to-purple-500" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-green-500/25">
                <span className="text-3xl">💎</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Wallet</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="text-gray-400 text-sm font-mono">{shortAddress(userAddress)}</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(userAddress)}
                    className="text-cyan-400 hover:text-cyan-300 text-xs"
                  >
                    📋 Copy
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button onClick={() => setShowDeposit(true)} className="btn-gradient">
                💳 Deposit
              </button>
              <Link href="/cashout" className="btn-outline">
                💸 Withdraw
              </Link>
            </div>
          </div>
        </div>

        {/* Balance Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass-strong rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl" />
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Total Balance</p>
            <p className="text-4xl font-bold text-white crypto-value mb-1">{formatUSDC(totalValue)}</p>
            <p className="text-sm text-green-400">+12.4% this month</p>
          </div>
          
          <div className="glass-strong rounded-2xl p-6">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Available</p>
            <p className="text-3xl font-bold text-green-400 crypto-value mb-1">{formatUSDC(balance)}</p>
            <p className="text-sm text-gray-500">Ready to use</p>
          </div>
          
          <div className="glass-strong rounded-2xl p-6">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">In Escrow</p>
            <p className="text-3xl font-bold text-purple-400 crypto-value mb-1">{formatUSDC(escrowLocked)}</p>
            <p className="text-sm text-gray-500">Locked in contracts</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Transactions", value: txStats?.totalTransactions || 0, icon: "📊" },
            { label: "Volume", value: formatUSDC(txStats?.totalVolume || 0), icon: "💹" },
            { label: "Pending", value: txStats?.pendingTransactions || 0, icon: "⏳" },
            { label: "Avg Gas", value: `${(txStats?.avgGasUsed || 0).toFixed(5)} XLM`, icon: "⛽" }
          ].map((stat) => (
            <div key={stat.label} className="stat-card text-center">
              <span className="text-2xl">{stat.icon}</span>
              <p className="text-lg font-bold text-white mt-2 crypto-value">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Live Prices */}
        <div className="glass-strong rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-yellow-400">📈</span> Live Prices
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(prices).map(([symbol, data]) => (
              <div key={symbol} className="glass rounded-xl p-4 text-center">
                <p className="text-lg font-bold text-white">{symbol}</p>
                <p className="text-xl font-bold text-cyan-400 crypto-value mt-1">
                  ${data.price.toFixed(symbol === 'BTC' || symbol === 'ETH' ? 2 : 4)}
                </p>
                <p className={`text-xs font-bold mt-1 ${data.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {data.change24h >= 0 ? '+' : ''}{data.change24h.toFixed(2)}%
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Transactions", icon: "📜", href: "/transactions", color: "cyan" },
            { label: "Analytics", icon: "📊", href: "/analytics", color: "purple" },
            { label: "Saved Jobs", icon: "🔖", href: "/saved", color: "pink" },
            { label: "Settings", icon: "⚙️", href: "/settings", color: "gray" }
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="glass rounded-xl p-5 flex items-center gap-4 hover:border-cyan-500/30 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl bg-${action.color}-500/20 border border-${action.color}-500/30 flex items-center justify-center text-xl group-hover:scale-110 transition-transform`}>
                {action.icon}
              </div>
              <span className="font-bold text-white group-hover:text-cyan-400 transition-colors">
                {action.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Network Info */}
        <div className="glass rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></span>
            <span className="text-green-400 font-bold">STELLAR TESTNET</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500 font-mono">
            <span>Block #4,847,293</span>
            <span>Gas: 0.00001 XLM</span>
            <span>Finality: ~2s</span>
          </div>
        </div>
      </div>

      {/* Deposit Modal */}
      {showDeposit && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-strong rounded-2xl p-6 w-full max-w-md animate-slideUp">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Deposit USDC</h2>
              <button onClick={() => setShowDeposit(false)} className="text-gray-400 hover:text-white text-2xl">
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-bold">
                  Amount (USDC)
                </label>
                <input
                  type="number"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="input-futuristic"
                  placeholder="Enter amount"
                />
              </div>
              
              <div className="flex gap-2">
                {[100, 250, 500, 1000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setDepositAmount(amt.toString())}
                    className="flex-1 py-2 glass rounded-lg text-gray-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                  >
                    ${amt}
                  </button>
                ))}
              </div>
              
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4 text-sm text-cyan-400">
                <p className="font-bold">Testnet Mode</p>
                <p className="text-cyan-500/80 text-xs mt-1">
                  This will add test USDC to your wallet for demo purposes.
                </p>
              </div>
              
              <button onClick={handleAddFunds} className="w-full btn-gradient">
                💳 Add Funds
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
