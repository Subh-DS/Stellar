"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getAllTransactions, getUserTransactions, TransactionType } from "@/lib/transactions";
import { formatUSDC } from "@/lib/usdc";
import Link from "next/link";

export default function TransactionsPage() {
  const { walletAddress, role } = useApp();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const userAddress = walletAddress || (role === "client" ? "GCLIENT_DEMO_ADDRESS" : "GFREELANCER_DEMO_ADDRESS");

  useEffect(() => {
    loadTransactions();
  }, [userAddress]);

  const loadTransactions = async () => {
    setLoading(true);
    const txs = await getAllTransactions();
    setTransactions(txs);
    setLoading(false);
  };

  const filteredTxs = transactions.filter(tx => {
    if (filter === "all") return true;
    return tx.type === filter;
  });

  const getTxIcon = (type) => {
    switch (type) {
      case TransactionType.ESCROW_FUND: return "🔒";
      case TransactionType.ESCROW_RELEASE: return "💸";
      case TransactionType.PLATFORM_FEE: return "🏦";
      case TransactionType.REFUND: return "↩️";
      default: return "📜";
    }
  };

  const getTxColor = (type) => {
    switch (type) {
      case TransactionType.ESCROW_FUND: return "cyan";
      case TransactionType.ESCROW_RELEASE: return "green";
      case TransactionType.PLATFORM_FEE: return "purple";
      case TransactionType.REFUND: return "orange";
      default: return "gray";
    }
  };

  const stats = {
    total: transactions.length,
    volume: transactions.reduce((sum, tx) => sum + tx.amount, 0),
    pending: transactions.filter(tx => tx.status === "pending").length,
    confirmed: transactions.filter(tx => tx.status === "confirmed").length
  };

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        
        {/* Header */}
        <div className="glass-strong rounded-2xl p-6 animate-slideUp relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-green-500" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-green-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <span className="text-3xl">📜</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Transaction History</h1>
                <p className="text-gray-400 text-sm">All on-chain transactions</p>
              </div>
            </div>
            
            <div className="network-status">
              <span className="dot"></span>
              STELLAR TESTNET • SYNCED
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Transactions", value: stats.total, icon: "📊", color: "cyan" },
            { label: "Total Volume", value: formatUSDC(stats.volume), icon: "💎", color: "green" },
            { label: "Confirmed", value: stats.confirmed, icon: "✅", color: "green" },
            { label: "Pending", value: stats.pending, icon: "⏳", color: "orange" }
          ].map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="flex items-center gap-3">
                <div className={`stat-card-icon ${stat.color}`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-xl font-bold text-white crypto-value">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {[
            { key: "all", label: "All" },
            { key: TransactionType.ESCROW_FUND, label: "Escrow Fund" },
            { key: TransactionType.ESCROW_RELEASE, label: "Payment Release" },
            { key: TransactionType.PLATFORM_FEE, label: "Platform Fee" }
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                filter === f.key
                  ? "bg-cyan-500 text-black"
                  : "glass text-gray-400 hover:text-cyan-400"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Transactions List */}
        {loading ? (
          <div className="glass-strong rounded-2xl p-12 text-center">
            <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" 
                 style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }} />
            <p className="text-gray-400 mt-4 font-mono">FETCHING BLOCKCHAIN DATA...</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTxs.map((tx, i) => (
              <div 
                key={tx.id} 
                className="glass-strong rounded-xl p-5 animate-slideUp hover:border-cyan-500/30 transition-all"
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl bg-${getTxColor(tx.type)}-500/20 border border-${getTxColor(tx.type)}-500/30`}
                         style={{ 
                           background: `rgba(${tx.type === TransactionType.ESCROW_RELEASE ? '0, 255, 150' : '0, 240, 255'}, 0.1)`,
                           borderColor: `rgba(${tx.type === TransactionType.ESCROW_RELEASE ? '0, 255, 150' : '0, 240, 255'}, 0.3)`
                         }}>
                      {getTxIcon(tx.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-white">{tx.type.replace(/_/g, ' ')}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                          tx.status === 'confirmed' 
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                        }`}>
                          {tx.status === 'confirmed' ? '✓ CONFIRMED' : '⏳ PENDING'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400">{tx.jobTitle}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 font-mono">
                        <span>TX: <span className="text-cyan-400">{tx.hash}</span></span>
                        {tx.blockNumber && <span>Block: #{tx.blockNumber}</span>}
                        <span>Gas: {tx.gasUsed} XLM</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className={`text-xl font-bold crypto-value ${
                      tx.type === TransactionType.ESCROW_RELEASE ? 'text-green-400' : 'text-cyan-400'
                    }`}>
                      {tx.type === TransactionType.ESCROW_RELEASE ? '+' : ''}{formatUSDC(tx.amount)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(tx.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-700/50 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">From:</span>
                    <span className="text-purple-400">{tx.from}</span>
                  </div>
                  <span className="text-gray-600">→</span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">To:</span>
                    <span className="text-cyan-400">{tx.to}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
