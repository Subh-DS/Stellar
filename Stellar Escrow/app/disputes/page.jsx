"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getAllDisputes, getUserDisputes, createDispute, addDisputeMessage, resolveDispute, DisputeStatus, DisputeReason, ResolutionType } from "@/lib/disputes";
import { formatUSDC } from "@/lib/usdc";
import Link from "next/link";

export default function DisputesPage() {
  const { walletAddress, role } = useApp();
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewDispute, setShowNewDispute] = useState(false);
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [newMessage, setNewMessage] = useState("");

  const userAddress = walletAddress || (role === "client" ? "GCLIENT_DEMO_ADDRESS" : "GFREELANCER_DEMO_ADDRESS");

  useEffect(() => {
    loadDisputes();
  }, []);

  const loadDisputes = async () => {
    setLoading(true);
    const allDisputes = await getAllDisputes();
    setDisputes(allDisputes);
    setLoading(false);
  };

  const handleAddMessage = async () => {
    if (!newMessage.trim() || !selectedDispute) return;
    await addDisputeMessage(selectedDispute.id, role || "user", newMessage);
    setNewMessage("");
    loadDisputes();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case DisputeStatus.OPEN: return "orange";
      case DisputeStatus.UNDER_REVIEW: return "purple";
      case DisputeStatus.RESOLVED: return "green";
      default: return "gray";
    }
  };

  const stats = {
    total: disputes.length,
    open: disputes.filter(d => d.status === DisputeStatus.OPEN).length,
    resolved: disputes.filter(d => d.status === DisputeStatus.RESOLVED).length
  };

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        
        {/* Header */}
        <div className="glass-strong rounded-2xl p-6 animate-slideUp relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-red-500 to-purple-500" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/25">
                <span className="text-3xl">⚖️</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Dispute Resolution</h1>
                <p className="text-gray-400 text-sm">Fair resolution for all parties</p>
              </div>
            </div>
            
            <button
              onClick={() => setShowNewDispute(true)}
              className="btn-gradient"
            >
              🚨 Open Dispute
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total Disputes", value: stats.total, icon: "📊", color: "cyan" },
            { label: "Open", value: stats.open, icon: "⚠️", color: "orange" },
            { label: "Resolved", value: stats.resolved, icon: "✅", color: "green" }
          ].map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="flex items-center gap-3">
                <div className={`stat-card-icon ${stat.color}`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Disputes List */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-orange-400">📋</span> All Disputes
            </h2>
            
            {loading ? (
              <div className="glass-strong rounded-2xl p-12 text-center">
                <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-gray-400 mt-4 font-mono">LOADING...</p>
              </div>
            ) : disputes.length === 0 ? (
              <div className="glass-strong rounded-2xl p-12 text-center">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-white mb-2">No Disputes</h3>
                <p className="text-gray-400">All transactions are running smoothly!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {disputes.map((dispute) => (
                  <button
                    key={dispute.id}
                    onClick={() => setSelectedDispute(dispute)}
                    className={`w-full glass-strong rounded-xl p-4 text-left transition-all hover:border-orange-500/30 ${
                      selectedDispute?.id === dispute.id ? 'border-orange-500/50' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-white">{dispute.jobTitle}</span>
                      <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                        dispute.status === DisputeStatus.OPEN 
                          ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                          : dispute.status === DisputeStatus.RESOLVED
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      }`}>
                        {dispute.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{dispute.reason}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      Opened: {new Date(dispute.createdAt).toLocaleDateString()}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dispute Details */}
          <div>
            {selectedDispute ? (
              <div className="glass-strong rounded-2xl p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">Dispute Details</h3>
                  <button onClick={() => setSelectedDispute(null)} className="text-gray-400 hover:text-white">
                    ✕
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="glass rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">Job</p>
                      <p className="font-bold text-white">{selectedDispute.jobTitle}</p>
                    </div>
                    <div className="glass rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">Status</p>
                      <p className={`font-bold ${
                        selectedDispute.status === DisputeStatus.RESOLVED ? 'text-green-400' : 'text-orange-400'
                      }`}>{selectedDispute.status.toUpperCase()}</p>
                    </div>
                  </div>
                  
                  <div className="glass rounded-xl p-4">
                    <p className="text-xs text-gray-500 mb-2">Description</p>
                    <p className="text-gray-300">{selectedDispute.description}</p>
                  </div>

                  {selectedDispute.resolution && (
                    <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                      <p className="text-xs text-green-500 mb-1">Resolution</p>
                      <p className="font-bold text-green-400">
                        {selectedDispute.resolution.replace(/_/g, ' ').toUpperCase()}
                      </p>
                      {selectedDispute.refundAmount > 0 && (
                        <p className="text-sm text-green-400/80 mt-1">
                          Refund Amount: {formatUSDC(selectedDispute.refundAmount)}
                        </p>
                      )}
                    </div>
                  )}
                  
                  {/* Messages */}
                  <div>
                    <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Messages</p>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {selectedDispute.messages.map((msg, i) => (
                        <div 
                          key={i}
                          className={`rounded-xl p-3 ${
                            msg.from === 'admin' 
                              ? 'bg-purple-500/10 border border-purple-500/30'
                              : 'glass'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-bold ${
                              msg.from === 'admin' ? 'text-purple-400' :
                              msg.from === 'client' ? 'text-blue-400' : 'text-cyan-400'
                            }`}>
                              {msg.from.toUpperCase()}
                            </span>
                            <span className="text-xs text-gray-500">
                              {new Date(msg.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-300">{msg.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add Message */}
                  {selectedDispute.status !== DisputeStatus.RESOLVED && (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Add a message..."
                        className="input-futuristic flex-1"
                      />
                      <button onClick={handleAddMessage} className="btn-gradient px-6">
                        Send
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="glass-strong rounded-2xl p-12 text-center h-full flex flex-col items-center justify-center">
                <div className="text-6xl mb-4">👈</div>
                <p className="text-gray-400">Select a dispute to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
