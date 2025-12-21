// Transaction History Library
// Tracks all blockchain transactions

let transactions = [
  {
    id: "tx_1",
    hash: "0x7f8e3d...a4b2c1",
    type: "ESCROW_FUND",
    from: "GCLIENT1...A4B2",
    to: "CONTRACT...ESCROW",
    amount: 250,
    currency: "USDC",
    status: "confirmed",
    blockNumber: 4847290,
    gasUsed: 0.00001,
    timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
    jobId: "job_1",
    jobTitle: "Build E-commerce Website"
  },
  {
    id: "tx_2",
    hash: "0xa3c9f1...b7d4e2",
    type: "ESCROW_RELEASE",
    from: "CONTRACT...ESCROW",
    to: "GFREELANCER1...C3D4",
    amount: 237.50,
    currency: "USDC",
    status: "confirmed",
    blockNumber: 4847291,
    gasUsed: 0.00001,
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    jobId: "job_1",
    jobTitle: "Build E-commerce Website"
  },
  {
    id: "tx_3",
    hash: "0xb4d8a2...c6e5f3",
    type: "PLATFORM_FEE",
    from: "CONTRACT...ESCROW",
    to: "PLATFORM...WALLET",
    amount: 12.50,
    currency: "USDC",
    status: "confirmed",
    blockNumber: 4847291,
    gasUsed: 0.00001,
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    jobId: "job_1",
    jobTitle: "Build E-commerce Website"
  },
  {
    id: "tx_4",
    hash: "0xc5e9b3...d7f6g4",
    type: "ESCROW_FUND",
    from: "GCLIENT2...B5C3",
    to: "CONTRACT...ESCROW",
    amount: 500,
    currency: "USDC",
    status: "confirmed",
    blockNumber: 4847292,
    gasUsed: 0.00001,
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    jobId: "job_2",
    jobTitle: "Smart Contract Audit"
  },
  {
    id: "tx_5",
    hash: "0xd6fa4...e8g7h5",
    type: "ESCROW_FUND",
    from: "GCLIENT1...A4B2",
    to: "CONTRACT...ESCROW",
    amount: 150,
    currency: "USDC",
    status: "pending",
    blockNumber: null,
    gasUsed: 0.00001,
    timestamp: new Date().toISOString(),
    jobId: "job_3",
    jobTitle: "Logo Design"
  }
];

// Transaction types
export const TransactionType = {
  ESCROW_FUND: "ESCROW_FUND",
  ESCROW_RELEASE: "ESCROW_RELEASE",
  PLATFORM_FEE: "PLATFORM_FEE",
  REFUND: "REFUND",
  DISPUTE_RESOLUTION: "DISPUTE_RESOLUTION"
};

// Get all transactions
export const getAllTransactions = async () => {
  return transactions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

// Get transactions for a user (as sender or receiver)
export const getUserTransactions = async (userAddress) => {
  return transactions.filter(tx => 
    tx.from.includes(userAddress.slice(0, 6)) || 
    tx.to.includes(userAddress.slice(0, 6))
  ).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

// Get transactions for a specific job
export const getJobTransactions = async (jobId) => {
  return transactions.filter(tx => tx.jobId === jobId)
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
};

// Create a new transaction
export const createTransaction = async (txData) => {
  const tx = {
    id: `tx_${Date.now()}`,
    hash: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 8)}`,
    status: "pending",
    blockNumber: null,
    gasUsed: 0.00001,
    timestamp: new Date().toISOString(),
    ...txData
  };
  transactions.push(tx);
  
  // Simulate confirmation after 2 seconds
  setTimeout(() => {
    tx.status = "confirmed";
    tx.blockNumber = 4847293 + transactions.length;
  }, 2000);
  
  return tx;
};

// Get transaction stats
export const getTransactionStats = async (userAddress) => {
  const userTxs = await getUserTransactions(userAddress);
  return {
    totalTransactions: userTxs.length,
    totalVolume: userTxs.reduce((sum, tx) => sum + tx.amount, 0),
    pendingTransactions: userTxs.filter(tx => tx.status === "pending").length,
    avgGasUsed: userTxs.reduce((sum, tx) => sum + tx.gasUsed, 0) / userTxs.length || 0
  };
};

export default {
  TransactionType,
  getAllTransactions,
  getUserTransactions,
  getJobTransactions,
  createTransaction,
  getTransactionStats
};
