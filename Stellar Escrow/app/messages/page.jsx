"use client";

import { useState, useEffect, useRef } from "react";
import { useApp } from "@/app/providers";
import { getUserConversations, getConversationMessages, sendMessage, markMessagesAsRead, getOrCreateConversation } from "@/lib/messages";
import Link from "next/link";

export default function MessagesPage() {
  const { walletAddress, role } = useApp();
  const [conversations, setConversations] = useState([]);
  const [selectedConv, setSelectedConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  const userAddress = walletAddress || (role === "client" ? "GCLIENT_DEMO_ADDRESS" : "GFREELANCER_DEMO_ADDRESS");
  const shortAddress = (addr) => addr ? `${addr.slice(0, 4)}...${addr.slice(-4)}` : "N/A";

  useEffect(() => {
    loadConversations();
  }, [userAddress]);

  useEffect(() => {
    if (selectedConv) {
      loadMessages(selectedConv.id);
    }
  }, [selectedConv]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadConversations = async () => {
    setLoading(true);
    const convs = await getUserConversations(userAddress);
    setConversations(convs);
    if (convs.length > 0 && !selectedConv) {
      setSelectedConv(convs[0]);
    }
    setLoading(false);
  };

  const loadMessages = async (conversationId) => {
    const msgs = await getConversationMessages(conversationId);
    setMessages(msgs);
    await markMessagesAsRead(conversationId, userAddress);
    loadConversations(); // Refresh to update unread counts
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConv) return;

    await sendMessage(selectedConv.id, userAddress, newMessage);
    setNewMessage("");
    loadMessages(selectedConv.id);
  };

  const getOtherParty = (conv) => {
    return conv.clientAddress === userAddress ? conv.freelancerAddress : conv.clientAddress;
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return "Yesterday";
    } else if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="glass-strong rounded-2xl border border-cyan-500/20 overflow-hidden animate-slideUp" style={{ height: "calc(100vh - 150px)" }}>
          <div className="flex h-full">
            
            {/* Conversations Sidebar */}
            <div className="w-80 border-r border-gray-700 flex flex-col">
              <div className="p-4 border-b border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <span className="text-lg">💬</span>
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-white">Messages</h1>
                    <p className="text-xs text-gray-500">{conversations.length} conversations</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {loading ? (
                  <div className="p-6 text-center">
                    <div className="animate-spin w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full mx-auto" />
                  </div>
                ) : conversations.length === 0 ? (
                  <div className="p-6 text-center text-gray-500">
                    <span className="text-4xl block mb-3">📭</span>
                    <p className="text-sm">No conversations yet</p>
                  </div>
                ) : (
                  conversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedConv(conv)}
                      className={`w-full p-4 text-left transition-all border-b border-gray-700/50 hover:bg-white/5 ${
                        selectedConv?.id === conv.id ? "bg-cyan-500/10 border-l-4 border-l-cyan-500" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
                          {getOtherParty(conv).slice(1, 3)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-white truncate text-sm">
                              {shortAddress(getOtherParty(conv))}
                            </p>
                            <span className="text-xs text-gray-500 shrink-0">
                              {formatTime(conv.lastMessageAt)}
                            </span>
                          </div>
                          <p className="text-xs text-cyan-400 truncate mt-0.5">{conv.jobTitle}</p>
                          <p className="text-sm text-gray-400 truncate mt-1">{conv.lastMessage}</p>
                        </div>
                        {conv.unreadCount > 0 && (
                          <span className="w-5 h-5 rounded-full bg-cyan-500 text-black text-xs flex items-center justify-center shrink-0 font-bold">
                            {conv.unreadCount}
                          </span>
                        )}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 flex flex-col">
              {selectedConv ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-600 flex items-center justify-center text-sm font-bold text-white">
                        {getOtherParty(selectedConv).slice(1, 3)}
                      </div>
                      <div>
                        <p className="font-semibold text-white">
                          {shortAddress(getOtherParty(selectedConv))}
                        </p>
                        <p className="text-xs text-cyan-400">{selectedConv.jobTitle}</p>
                      </div>
                    </div>
                    <Link 
                      href={`/escrow/${selectedConv.jobId}`}
                      className="text-sm text-cyan-400 hover:text-cyan-300 font-medium"
                    >
                      View Job →
                    </Link>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/20">
                    {messages.map((msg) => {
                      const isOwn = msg.senderAddress === userAddress;
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-md px-4 py-3 rounded-2xl ${
                              isOwn
                                ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-br-md"
                                : "glass text-white border border-gray-700 rounded-bl-md"
                            }`}
                          >
                            <p className="text-sm">{msg.content}</p>
                            <p className={`text-xs mt-1 ${isOwn ? "text-white/70" : "text-gray-500"}`}>
                              {formatTime(msg.createdAt)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700 bg-black/30">
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="input-futuristic flex-1"
                      />
                      <button
                        type="submit"
                        disabled={!newMessage.trim()}
                        className="btn-gradient px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Send
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <span className="text-6xl block mb-4">💬</span>
                    <p className="text-lg font-medium text-white">Select a conversation</p>
                    <p className="text-sm text-gray-400">Choose a conversation from the sidebar to start messaging</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
