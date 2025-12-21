// Dispute Resolution System
// Handles disagreements between clients and freelancers

let disputes = [
  {
    id: "dispute_1",
    jobId: "job_old_1",
    jobTitle: "Mobile App Development",
    clientAddress: "GCLIENT1...A4B2",
    freelancerAddress: "GFREELANCER1...C3D4",
    initiatedBy: "client",
    reason: "Work not matching requirements",
    description: "The delivered work does not match the specifications agreed upon. Missing key features.",
    status: "resolved",
    resolution: "partial_refund",
    refundAmount: 150,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    resolvedAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    messages: [
      { from: "client", message: "The app is missing the payment integration feature.", timestamp: new Date(Date.now() - 86400000 * 10).toISOString() },
      { from: "freelancer", message: "Payment integration was not in the original scope.", timestamp: new Date(Date.now() - 86400000 * 9).toISOString() },
      { from: "admin", message: "After reviewing the job description, we agree to a partial refund.", timestamp: new Date(Date.now() - 86400000 * 7).toISOString() }
    ]
  }
];

// Dispute statuses
export const DisputeStatus = {
  OPEN: "open",
  UNDER_REVIEW: "under_review",
  RESOLVED: "resolved",
  CLOSED: "closed"
};

// Dispute reasons
export const DisputeReason = {
  QUALITY_ISSUE: "Quality not as expected",
  INCOMPLETE_WORK: "Work not complete",
  MISSED_DEADLINE: "Deadline missed",
  COMMUNICATION_ISSUE: "Poor communication",
  SCOPE_DISAGREEMENT: "Scope disagreement",
  OTHER: "Other"
};

// Resolution types
export const ResolutionType = {
  FULL_REFUND: "full_refund",
  PARTIAL_REFUND: "partial_refund",
  RELEASE_PAYMENT: "release_payment",
  MUTUAL_AGREEMENT: "mutual_agreement"
};

// Create a new dispute
export const createDispute = async (disputeData) => {
  const dispute = {
    id: `dispute_${Date.now()}`,
    status: DisputeStatus.OPEN,
    messages: [],
    createdAt: new Date().toISOString(),
    resolvedAt: null,
    ...disputeData
  };
  disputes.push(dispute);
  return dispute;
};

// Get all disputes
export const getAllDisputes = async () => {
  return disputes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

// Get disputes for a user
export const getUserDisputes = async (userAddress) => {
  return disputes.filter(d => 
    d.clientAddress.includes(userAddress.slice(0, 6)) || 
    d.freelancerAddress.includes(userAddress.slice(0, 6))
  ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

// Get dispute by ID
export const getDispute = async (disputeId) => {
  return disputes.find(d => d.id === disputeId) || null;
};

// Add message to dispute
export const addDisputeMessage = async (disputeId, from, message) => {
  const dispute = disputes.find(d => d.id === disputeId);
  if (dispute) {
    dispute.messages.push({
      from,
      message,
      timestamp: new Date().toISOString()
    });
  }
  return dispute;
};

// Resolve dispute
export const resolveDispute = async (disputeId, resolution, refundAmount = 0) => {
  const dispute = disputes.find(d => d.id === disputeId);
  if (dispute) {
    dispute.status = DisputeStatus.RESOLVED;
    dispute.resolution = resolution;
    dispute.refundAmount = refundAmount;
    dispute.resolvedAt = new Date().toISOString();
  }
  return dispute;
};

// Get dispute stats
export const getDisputeStats = async () => {
  return {
    total: disputes.length,
    open: disputes.filter(d => d.status === DisputeStatus.OPEN).length,
    resolved: disputes.filter(d => d.status === DisputeStatus.RESOLVED).length,
    avgResolutionTime: "3.2 days"
  };
};

export default {
  DisputeStatus,
  DisputeReason,
  ResolutionType,
  createDispute,
  getAllDisputes,
  getUserDisputes,
  getDispute,
  addDisputeMessage,
  resolveDispute,
  getDisputeStats
};
