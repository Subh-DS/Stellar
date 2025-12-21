// Notifications System
// This module handles user notifications

// In-memory storage (would be database in production)
let notifications = [];

// Notification types
export const NotificationType = {
  JOB_CREATED: "job_created",
  JOB_ACCEPTED: "job_accepted",
  WORK_SUBMITTED: "work_submitted",
  WORK_APPROVED: "work_approved",
  PAYMENT_RECEIVED: "payment_received",
  NEW_MESSAGE: "new_message",
  REVIEW_RECEIVED: "review_received",
  DEADLINE_REMINDER: "deadline_reminder"
};

// Initialize with demo notifications
const initDemoData = () => {
  notifications = [
    {
      id: "notif_1",
      userAddress: "GFREELANCER_DEMO_ADDRESS",
      type: NotificationType.JOB_ACCEPTED,
      title: "Job Accepted!",
      message: "You've been assigned to 'Build E-commerce Website'",
      read: false,
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      link: "/escrow/job_1"
    },
    {
      id: "notif_2",
      userAddress: "GFREELANCER_DEMO_ADDRESS",
      type: NotificationType.NEW_MESSAGE,
      title: "New Message",
      message: "Client sent you a message about the project",
      read: false,
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      link: "/messages"
    },
    {
      id: "notif_3",
      userAddress: "GCLIENT_DEMO_ADDRESS",
      type: NotificationType.WORK_SUBMITTED,
      title: "Work Submitted",
      message: "Freelancer submitted work for 'Logo Design'",
      read: true,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      link: "/escrow/job_2"
    },
    {
      id: "notif_4",
      userAddress: "GFREELANCER_DEMO_ADDRESS",
      type: NotificationType.PAYMENT_RECEIVED,
      title: "Payment Received!",
      message: "You received $95.00 USDC for completing 'Mobile App UI Design'",
      read: true,
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      link: "/cashout"
    },
    {
      id: "notif_5",
      userAddress: "GFREELANCER_DEMO_ADDRESS",
      type: NotificationType.REVIEW_RECEIVED,
      title: "New Review",
      message: "Client left you a 5-star review! ⭐⭐⭐⭐⭐",
      read: false,
      createdAt: new Date(Date.now() - 1800000).toISOString(),
      link: "/profile"
    }
  ];
};

initDemoData();

// Create a notification
export const createNotification = async (notificationData) => {
  const notification = {
    id: `notif_${Date.now()}`,
    ...notificationData,
    read: false,
    createdAt: new Date().toISOString()
  };
  notifications.push(notification);
  return notification;
};

// Get notifications for a user
export const getUserNotifications = async (userAddress) => {
  return notifications
    .filter(n => n.userAddress === userAddress)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

// Get unread notification count
export const getUnreadNotificationCount = async (userAddress) => {
  return notifications.filter(n => n.userAddress === userAddress && !n.read).length;
};

// Mark notification as read
export const markNotificationAsRead = async (notificationId) => {
  const notification = notifications.find(n => n.id === notificationId);
  if (notification) {
    notification.read = true;
  }
  return notification;
};

// Mark all notifications as read
export const markAllNotificationsAsRead = async (userAddress) => {
  notifications.forEach(n => {
    if (n.userAddress === userAddress) {
      n.read = true;
    }
  });
};

// Delete a notification
export const deleteNotification = async (notificationId) => {
  const index = notifications.findIndex(n => n.id === notificationId);
  if (index > -1) {
    notifications.splice(index, 1);
  }
};

// Helper function to create specific notification types
export const notifyJobCreated = async (clientAddress, jobTitle, jobId) => {
  return createNotification({
    userAddress: clientAddress,
    type: NotificationType.JOB_CREATED,
    title: "Job Posted Successfully",
    message: `Your job '${jobTitle}' has been posted and is now visible to freelancers.`,
    link: `/escrow/${jobId}`
  });
};

export const notifyJobAccepted = async (freelancerAddress, jobTitle, jobId) => {
  return createNotification({
    userAddress: freelancerAddress,
    type: NotificationType.JOB_ACCEPTED,
    title: "Job Accepted!",
    message: `You've been assigned to '${jobTitle}'`,
    link: `/escrow/${jobId}`
  });
};

export const notifyWorkSubmitted = async (clientAddress, jobTitle, jobId) => {
  return createNotification({
    userAddress: clientAddress,
    type: NotificationType.WORK_SUBMITTED,
    title: "Work Submitted for Review",
    message: `Freelancer submitted work for '${jobTitle}'`,
    link: `/escrow/${jobId}`
  });
};

export const notifyPaymentReceived = async (freelancerAddress, amount, jobTitle) => {
  return createNotification({
    userAddress: freelancerAddress,
    type: NotificationType.PAYMENT_RECEIVED,
    title: "Payment Received! 💰",
    message: `You received $${amount.toFixed(2)} USDC for completing '${jobTitle}'`,
    link: "/cashout"
  });
};

export default {
  NotificationType,
  createNotification,
  getUserNotifications,
  getUnreadNotificationCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  notifyJobCreated,
  notifyJobAccepted,
  notifyWorkSubmitted,
  notifyPaymentReceived
};
