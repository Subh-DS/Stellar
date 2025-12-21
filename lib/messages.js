// Messaging System
// This module handles messaging between clients and freelancers

// In-memory storage (would be database in production)
let conversations = [];
let messages = [];

// Initialize with some demo data
const initDemoData = () => {
  conversations = [
    {
      id: "conv_1",
      jobId: "job_1",
      clientAddress: "GCLIENT1",
      freelancerAddress: "GFREELANCER1",
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      lastMessageAt: new Date(Date.now() - 3600000).toISOString(),
      jobTitle: "Build E-commerce Website"
    }
  ];
  
  messages = [
    {
      id: "msg_1",
      conversationId: "conv_1",
      senderAddress: "GCLIENT1",
      content: "Hi! I've accepted your application. When can you start?",
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      read: true
    },
    {
      id: "msg_2",
      conversationId: "conv_1",
      senderAddress: "GFREELANCER1",
      content: "Hello! Thank you for the opportunity. I can start right away!",
      createdAt: new Date(Date.now() - 86400000 * 2 + 3600000).toISOString(),
      read: true
    },
    {
      id: "msg_3",
      conversationId: "conv_1",
      senderAddress: "GCLIENT1",
      content: "Great! Please let me know if you have any questions about the requirements.",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      read: true
    },
    {
      id: "msg_4",
      conversationId: "conv_1",
      senderAddress: "GFREELANCER1",
      content: "I've completed the first milestone. Can you review it?",
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      read: false
    }
  ];
};

initDemoData();

// Get or create a conversation for a job
export const getOrCreateConversation = async (jobId, clientAddress, freelancerAddress, jobTitle) => {
  let conversation = conversations.find(
    c => c.jobId === jobId && c.clientAddress === clientAddress && c.freelancerAddress === freelancerAddress
  );
  
  if (!conversation) {
    conversation = {
      id: `conv_${Date.now()}`,
      jobId,
      clientAddress,
      freelancerAddress,
      jobTitle,
      createdAt: new Date().toISOString(),
      lastMessageAt: new Date().toISOString()
    };
    conversations.push(conversation);
  }
  
  return conversation;
};

// Get all conversations for a user
export const getUserConversations = async (userAddress) => {
  const userConvs = conversations.filter(
    c => c.clientAddress === userAddress || c.freelancerAddress === userAddress
  );
  
  // Add last message and unread count to each conversation
  return userConvs.map(conv => {
    const convMessages = messages.filter(m => m.conversationId === conv.id);
    const lastMessage = convMessages[convMessages.length - 1];
    const unreadCount = convMessages.filter(
      m => !m.read && m.senderAddress !== userAddress
    ).length;
    
    return {
      ...conv,
      lastMessage: lastMessage?.content || "",
      unreadCount
    };
  }).sort((a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt));
};

// Get messages for a conversation
export const getConversationMessages = async (conversationId) => {
  return messages
    .filter(m => m.conversationId === conversationId)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
};

// Send a message
export const sendMessage = async (conversationId, senderAddress, content) => {
  const message = {
    id: `msg_${Date.now()}`,
    conversationId,
    senderAddress,
    content,
    createdAt: new Date().toISOString(),
    read: false
  };
  
  messages.push(message);
  
  // Update conversation's lastMessageAt
  const conv = conversations.find(c => c.id === conversationId);
  if (conv) {
    conv.lastMessageAt = message.createdAt;
  }
  
  return message;
};

// Mark messages as read
export const markMessagesAsRead = async (conversationId, readerAddress) => {
  messages.forEach(msg => {
    if (msg.conversationId === conversationId && msg.senderAddress !== readerAddress) {
      msg.read = true;
    }
  });
};

// Get unread message count for a user
export const getUnreadCount = async (userAddress) => {
  const userConvs = conversations.filter(
    c => c.clientAddress === userAddress || c.freelancerAddress === userAddress
  );
  
  let count = 0;
  userConvs.forEach(conv => {
    count += messages.filter(
      m => m.conversationId === conv.id && !m.read && m.senderAddress !== userAddress
    ).length;
  });
  
  return count;
};

export default {
  getOrCreateConversation,
  getUserConversations,
  getConversationMessages,
  sendMessage,
  markMessagesAsRead,
  getUnreadCount
};
