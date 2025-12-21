/**
 * USDC Token Utilities for Stellar Testnet
 * Handles balance fetching, transfers, and display
 */

// Stellar Testnet USDC asset info
export const USDC_ASSET = {
  code: "USDC",
  issuer: "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5", // Testnet issuer
  testnet: true
};

// Mock balances for demo (stored in localStorage)
const BALANCE_KEY = "userBalances";

// SSR-safe localStorage helpers
const getBalances = () => {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(BALANCE_KEY) || "{}");
  } catch {
    return {};
  }
};
const setBalances = (balances) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(BALANCE_KEY, JSON.stringify(balances));
  }
};

/**
 * Initialize user balance if not exists
 * @param {string} address - Stellar address
 */
function initBalance(address) {
  if (typeof window === "undefined") {
    // Return default balance during SSR
    return { usdc: 1000, xlm: 100, escrowLocked: 0 };
  }
  const balances = getBalances();
  if (!balances[address]) {
    // Start with 1000 USDC for testnet demo
    balances[address] = {
      usdc: 1000,
      xlm: 100,
      escrowLocked: 0
    };
    setBalances(balances);
  }
  return balances[address];
}

/**
 * Get USDC balance for an address
 * @param {string} address - Stellar public key
 * @returns {Promise<number>} USDC balance
 */
export async function getUSDCBalance(address) {
  if (!address) return 0;
  const balance = initBalance(address);
  return balance.usdc;
}

/**
 * Get XLM balance for an address
 * @param {string} address - Stellar public key
 * @returns {Promise<number>} XLM balance
 */
export async function getXLMBalance(address) {
  if (!address) return 0;
  const balance = initBalance(address);
  return balance.xlm;
}

/**
 * Get escrow locked amount for an address
 * @param {string} address - Stellar public key
 * @returns {Promise<number>} Locked USDC amount
 */
export async function getEscrowLocked(address) {
  if (!address) return 0;
  const balance = initBalance(address);
  return balance.escrowLocked || 0;
}

/**
 * Get all balances for an address
 * @param {string} address - Stellar public key
 * @returns {Promise<object>} All balances
 */
export async function getAllBalances(address) {
  if (!address) return { usdc: 0, xlm: 0, escrowLocked: 0 };
  return initBalance(address);
}

/**
 * Lock USDC in escrow (deposit for a job)
 * @param {string} address - Client's address
 * @param {number} amount - Amount to lock
 * @returns {Promise<boolean>} Success status
 */
export async function lockInEscrow(address, amount) {
  const balances = getBalances();
  const balance = initBalance(address);
  
  if (balance.usdc < amount) {
    throw new Error(`Insufficient USDC balance. You have ${balance.usdc} USDC`);
  }
  
  balances[address].usdc -= amount;
  balances[address].escrowLocked = (balances[address].escrowLocked || 0) + amount;
  setBalances(balances);
  
  return true;
}

/**
 * Release USDC from escrow to freelancer
 * @param {string} clientAddress - Client's address
 * @param {string} freelancerAddress - Freelancer's address
 * @param {number} amount - Payment amount
 * @param {number} platformFee - Platform fee
 * @returns {Promise<boolean>} Success status
 */
export async function releaseFromEscrow(clientAddress, freelancerAddress, amount, platformFee) {
  const balances = getBalances();
  
  // Initialize balances if needed
  initBalance(clientAddress);
  initBalance(freelancerAddress);
  
  const totalAmount = amount + platformFee;
  
  if (balances[clientAddress].escrowLocked < totalAmount) {
    throw new Error("Insufficient escrow balance");
  }
  
  // Deduct from escrow
  balances[clientAddress].escrowLocked -= totalAmount;
  
  // Pay freelancer (minus platform fee)
  balances[freelancerAddress].usdc += amount;
  
  setBalances(balances);
  
  return true;
}

/**
 * Refund USDC from escrow back to client
 * @param {string} clientAddress - Client's address
 * @param {number} amount - Amount to refund
 * @returns {Promise<boolean>} Success status
 */
export async function refundFromEscrow(clientAddress, amount) {
  const balances = getBalances();
  
  initBalance(clientAddress);
  
  if (balances[clientAddress].escrowLocked < amount) {
    throw new Error("Insufficient escrow balance");
  }
  
  balances[clientAddress].escrowLocked -= amount;
  balances[clientAddress].usdc += amount;
  
  setBalances(balances);
  
  return true;
}

/**
 * Cash out USDC (mock fiat conversion via anchor)
 * @param {string} address - User's address
 * @param {number} amount - Amount to cash out
 * @returns {Promise<object>} Cash out details
 */
export async function cashOut(address, amount) {
  const balances = getBalances();
  
  initBalance(address);
  
  if (balances[address].usdc < amount) {
    throw new Error(`Insufficient balance. You have ${balances[address].usdc} USDC`);
  }
  
  balances[address].usdc -= amount;
  setBalances(balances);
  
  // Simulate anchor processing
  return {
    success: true,
    amount,
    fiatEquivalent: amount, // 1:1 for demo
    currency: "USD",
    transactionId: `CASH_${Date.now()}`,
    estimatedArrival: "1-3 business days"
  };
}

/**
 * Add USDC to balance (for testing/faucet)
 * @param {string} address - User's address
 * @param {number} amount - Amount to add
 * @returns {Promise<number>} New balance
 */
export async function addTestFunds(address, amount = 100) {
  const balances = getBalances();
  initBalance(address);
  
  balances[address].usdc += amount;
  setBalances(balances);
  
  return balances[address].usdc;
}

/**
 * Format USDC amount for display
 * @param {number} amount - Amount in USDC
 * @returns {string} Formatted string
 */
export function formatUSDC(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

/**
 * Parse USDC input string to number
 * @param {string} input - User input
 * @returns {number} Parsed amount
 */
export function parseUSDCInput(input) {
  const cleaned = input.replace(/[^0-9.]/g, '');
  const amount = parseFloat(cleaned);
  return isNaN(amount) ? 0 : Math.round(amount * 100) / 100;
}
