// Crypto Prices Service
// Simulates live crypto price feeds

let prices = {
  XLM: { price: 0.1234, change24h: 2.5 },
  USDC: { price: 1.0000, change24h: 0.01 },
  BTC: { price: 43521.45, change24h: -1.2 },
  ETH: { price: 2341.89, change24h: 3.4 },
  SOL: { price: 98.76, change24h: 5.2 }
};

// Get current price
export const getPrice = (symbol) => {
  return prices[symbol] || { price: 0, change24h: 0 };
};

// Get all prices
export const getAllPrices = () => {
  return prices;
};

// Simulate price updates
export const subscribeToPrices = (callback) => {
  const interval = setInterval(() => {
    // Simulate small price fluctuations
    Object.keys(prices).forEach(symbol => {
      if (symbol !== 'USDC') { // USDC stays stable
        const fluctuation = (Math.random() - 0.5) * 0.02; // ±1%
        prices[symbol].price *= (1 + fluctuation);
        prices[symbol].change24h += fluctuation * 10;
      }
    });
    callback(prices);
  }, 5000); // Update every 5 seconds
  
  return () => clearInterval(interval);
};

// Convert between currencies
export const convert = (amount, from, to) => {
  const fromPrice = prices[from]?.price || 1;
  const toPrice = prices[to]?.price || 1;
  return (amount * fromPrice) / toPrice;
};

// Get gas estimate in XLM
export const getGasEstimate = (transactionType) => {
  const gasEstimates = {
    transfer: 0.00001,
    escrowFund: 0.00003,
    escrowRelease: 0.00002,
    contractDeploy: 0.0001
  };
  return gasEstimates[transactionType] || 0.00001;
};

export default {
  getPrice,
  getAllPrices,
  subscribeToPrices,
  convert,
  getGasEstimate
};
