"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getUserNotifications, markNotificationAsRead, markAllNotificationsAsRead, NotificationType } from "@/lib/notifications";
import Link from "next/link";

export default function NotificationsPage() {
  const { walletAddress, role } = useApp();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const userAddress = walletAddress || (role === "client" ? "GCLIENT_DEMO_ADDRESS" : "GFREELANCER_DEMO_ADDRESS");

  useEffect(() => {
    loadNotifications();
  }, [userAddress]);

  const loadNotifications = async () => {
    setLoading(true);
    const notifs = await getUserNotifications(userAddress);
    setNotifications(notifs);
    setLoading(false);
  };

  const handleMarkAsRead = async (notificationId) => {
    await markNotificationAsRead(notificationId);
    loadNotifications();
  };

  const handleMarkAllAsRead = async () => {
    await markAllNotificationsAsRead(userAddress);
    loadNotifications();
  };

  const getNotificationIcon = (type) => {
    const icons = {
      [NotificationType.JOB_CREATED]: "📋",
      [NotificationType.JOB_ACCEPTED]: "🎉",
      [NotificationType.WORK_SUBMITTED]: "📤",
      [NotificationType.WORK_APPROVED]: "✅",
      [NotificationType.PAYMENT_RECEIVED]: "💰",
      [NotificationType.NEW_MESSAGE]: "💬",
      [NotificationType.REVIEW_RECEIVED]: "⭐",
      [NotificationType.DEADLINE_REMINDER]: "⏰"
    };
    return icons[type] || "🔔";
  };

  const getNotificationColor = (type) => {
    const colors = {
      [NotificationType.JOB_CREATED]: "bg-blue-100",
      [NotificationType.JOB_ACCEPTED]: "bg-green-100",
      [NotificationType.WORK_SUBMITTED]: "bg-violet-100",
      [NotificationType.WORK_APPROVED]: "bg-green-100",
      [NotificationType.PAYMENT_RECEIVED]: "bg-amber-100",
      [NotificationType.NEW_MESSAGE]: "bg-cyan-100",
      [NotificationType.REVIEW_RECEIVED]: "bg-yellow-100",
      [NotificationType.DEADLINE_REMINDER]: "bg-red-100"
    };
    return colors[type] || "bg-gray-100";
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === "all") return true;
    if (filter === "unread") return !n.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 animate-slideUp">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                <span className="text-2xl">🔔</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                <p className="text-gray-500 text-sm">
                  {unreadCount > 0 ? `${unreadCount} unread notifications` : "You're all caught up!"}
                </p>
              </div>
            </div>
            
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                Mark all as read
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {["all", "unread"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                filter === f
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300"
              }`}
            >
              {f} {f === "unread" && unreadCount > 0 && `(${unreadCount})`}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {loading ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto" />
              <p className="text-gray-500 mt-4">Loading notifications...</p>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <span className="text-6xl block mb-4">🔔</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Notifications</h3>
              <p className="text-gray-500">
                {filter === "unread" ? "You've read all your notifications!" : "You don't have any notifications yet."}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification, i) => (
              <div
                key={notification.id}
                className={`bg-white rounded-xl border shadow-sm p-4 transition-all hover:shadow-md animate-slideUp ${
                  notification.read ? "border-gray-200" : "border-blue-200 bg-blue-50/30"
                }`}
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${getNotificationColor(notification.type)}`}>
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-gray-900">{notification.title}</p>
                        <p className="text-gray-600 text-sm mt-1">{notification.message}</p>
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap">{formatTime(notification.createdAt)}</span>
                    </div>
                    
                    <div className="flex items-center gap-3 mt-3">
                      {notification.link && (
                        <Link
                          href={notification.link}
                          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                        >
                          View Details →
                        </Link>
                      )}
                      {!notification.read && (
                        <button
                          onClick={() => handleMarkAsRead(notification.id)}
                          className="text-sm text-gray-500 hover:text-gray-700"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {!notification.read && (
                    <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2" />
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
