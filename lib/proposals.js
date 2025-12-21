// Proposal/Bidding System
// Allows freelancers to submit proposals on jobs

let proposals = [
  {
    id: "prop_1",
    jobId: "job_2",
    jobTitle: "Smart Contract Audit",
    freelancerAddress: "GFREELANCER1...C3D4",
    freelancerName: "Alex Developer",
    bidAmount: 450,
    deliveryDays: 5,
    coverLetter: "I have extensive experience in smart contract security audits. I've audited over 50 contracts including DeFi protocols and NFT marketplaces. I can provide a comprehensive security report with recommendations.",
    status: "pending",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: "prop_2",
    jobId: "job_2",
    jobTitle: "Smart Contract Audit",
    freelancerAddress: "GFREELANCER2...D4E5",
    freelancerName: "Sarah Security",
    bidAmount: 500,
    deliveryDays: 7,
    coverLetter: "Certified smart contract auditor with 3+ years of experience. I specialize in Solidity and Rust-based contracts. My audits include detailed vulnerability analysis and gas optimization suggestions.",
    status: "pending",
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

// Proposal statuses
export const ProposalStatus = {
  PENDING: "pending",
  ACCEPTED: "accepted",
  REJECTED: "rejected",
  WITHDRAWN: "withdrawn"
};

// Create a new proposal
export const createProposal = async (proposalData) => {
  const proposal = {
    id: `prop_${Date.now()}`,
    status: ProposalStatus.PENDING,
    createdAt: new Date().toISOString(),
    ...proposalData
  };
  proposals.push(proposal);
  return proposal;
};

// Get all proposals for a job
export const getJobProposals = async (jobId) => {
  return proposals.filter(p => p.jobId === jobId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

// Get proposals by freelancer
export const getFreelancerProposals = async (freelancerAddress) => {
  return proposals.filter(p => 
    p.freelancerAddress.includes(freelancerAddress.slice(0, 6))
  ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

// Accept proposal
export const acceptProposal = async (proposalId) => {
  const proposal = proposals.find(p => p.id === proposalId);
  if (proposal) {
    proposal.status = ProposalStatus.ACCEPTED;
    // Reject other proposals for same job
    proposals.forEach(p => {
      if (p.jobId === proposal.jobId && p.id !== proposalId) {
        p.status = ProposalStatus.REJECTED;
      }
    });
  }
  return proposal;
};

// Reject proposal
export const rejectProposal = async (proposalId) => {
  const proposal = proposals.find(p => p.id === proposalId);
  if (proposal) {
    proposal.status = ProposalStatus.REJECTED;
  }
  return proposal;
};

// Withdraw proposal
export const withdrawProposal = async (proposalId) => {
  const proposal = proposals.find(p => p.id === proposalId);
  if (proposal) {
    proposal.status = ProposalStatus.WITHDRAWN;
  }
  return proposal;
};

// Get proposal count for a job
export const getProposalCount = async (jobId) => {
  return proposals.filter(p => p.jobId === jobId && p.status === ProposalStatus.PENDING).length;
};

export default {
  ProposalStatus,
  createProposal,
  getJobProposals,
  getFreelancerProposals,
  acceptProposal,
  rejectProposal,
  withdrawProposal,
  getProposalCount
};
