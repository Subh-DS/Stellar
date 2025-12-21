"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { useApp } from "@/app/providers";
import { getUSDCBalance, getEscrowLocked, formatUSDC, cashOut, addTestFunds } from "@/lib/usdc";

export default function CashOutPage() {
  const { walletAddress, role } = useApp();
  const [balance, setBalance] = useState(0);
  const [escrowLocked, setEscrowLocked] = useState(0);
  const [amount, setAmount] = useState("");
  const [processing, setProcessing] = useState(false);
  const [transactions, setTransactions] = useState([]);

  const userAddress = walletAddress || "GTEST...ADDRESS";
  const shortAddress = (addr) => addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : "N/A";

  useEffect(() => {
    async function loadData() {
      const [usdcBalance, locked] = await Promise.all([
        getUSDCBalance(userAddress),
        getEscrowLocked(userAddress)
      ]);
      setBalance(usdcBalance);
      setEscrowLocked(locked);
      
      // Load transaction history from localStorage
      if (typeof window !== "undefined") {
        const txHistory = JSON.parse(localStorage.getItem("cashoutHistory") || "[]")
          .filter(tx => tx.address === userAddress);
        setTransactions(txHistory);
      }
    }
    loadData();
  }, [userAddress]);

  const handleCashOut = async (e) => {
    e.preventDefault();
    const cashoutAmount = parseFloat(amount);
    
    if (cashoutAmount <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    if (cashoutAmount < 1) {
      alert("Minimum withdrawal is $1.00 USDC");
      return;
    }
    if (cashoutAmount > balance) {
      alert(`Insufficient balance. You have ${formatUSDC(balance)}`);
      return;
    }

    setProcessing(true);
    try {
      const result = await cashOut(userAddress, cashoutAmount);
      
      // Save to history
      const newTx = {
        id: result.transactionId,
        address: userAddress,
        amount: cashoutAmount,
        fee: cashoutAmount * 0.01,
        received: cashoutAmount * 0.99,
        status: "Processing",
        date: new Date().toISOString()
      };
      
      if (typeof window !== "undefined") {
        const history = JSON.parse(localStorage.getItem("cashoutHistory") || "[]");
        history.unshift(newTx);
        localStorage.setItem("cashoutHistory", JSON.stringify(history));
      }
      
      setBalance(await getUSDCBalance(userAddress));
      setTransactions([newTx, ...transactions]);
      setAmount("");
      
      alert(`Withdrawal successful!\n\nAmount: ${formatUSDC(cashoutAmount)}\nFee: ${formatUSDC(cashoutAmount * 0.01)}\nYou'll receive: ${formatUSDC(cashoutAmount * 0.99)}\n\nTransaction ID: ${result.transactionId}\nEstimated arrival: ${result.estimatedArrival}`);
    } catch (error) {
      alert(error.message);
    } finally {
      setProcessing(false);
    }
  };

  const handleAddTestFunds = async () => {
    const newBalance = await addTestFunds(userAddress, 500);
    setBalance(newBalance);
    alert("Added 500 USDC test funds!");
  };

  const totalBalance = balance + escrowLocked;

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Wallet</h1>
            <p className="text-gray-500 text-sm mt-1">Manage your USDC balance</p>
          </div>
          <Link href={role === "client" ? "/client/dashboard" : "/freelancer/dashboard"} className="btn-outline">
            Back to Dashboard
          </Link>
        </div>

        {/* Balance Overview */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <div className="text-center mb-6">
            <p className="text-sm text-gray-500 mb-1">Total Balance</p>
            <p className="text-4xl font-bold text-gray-900">{formatUSDC(totalBalance)}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-xl p-4 border border-green-200 text-center">
              <p className="text-sm text-gray-500 mb-1">Available</p>
              <p className="text-2xl font-bold text-green-600">{formatUSDC(balance)}</p>
              <p className="text-xs text-gray-400 mt-1">Ready to withdraw</p>
            </div>
            <div className="bg-violet-50 rounded-xl p-4 border border-violet-200 text-center">
              <p className="text-sm text-gray-500 mb-1">In Escrow</p>
              <p className="text-2xl font-bold text-violet-600">{formatUSDC(escrowLocked)}</p>
              <p className="text-xs text-gray-400 mt-1">Locked in active jobs</p>
            </div>
          </div>

          <div className="mt-4 p-3 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-500">
              <span className="font-mono">{userAddress}</span>
            </p>
          </div>
        </div>

        {/* Cash Out Form */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-lg">💸</span> Withdraw Funds
          </h2>
          
          <form onSubmit={handleCashOut} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount to withdraw (USDC)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  max={balance}
                  step="0.01"
                  min="1"
                  className="w-full pl-10 pr-4 py-4 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none text-xl font-semibold"
                  required
                />
              </div>
              <div className="flex justify-between mt-2 text-sm">
                <span className="text-gray-500">Min: $1.00</span>
                <button 
                  type="button" 
                  onClick={() => setAmount(balance.toString())}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Max: {formatUSDC(balance)}
                </button>
              </div>
            </div>

            {/* Quick Amounts */}
            <div className="flex gap-2">
              {[25, 50, 100, 250].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmount(Math.min(amt, balance).toString())}
                  disabled={balance < amt}
                  className="flex-1 py-2 rounded-lg border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  ${amt}
                </button>
              ))}
            </div>

            {/* Withdrawal Method */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Withdrawal Method
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 border-2 border-blue-500 rounded-xl bg-blue-50">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">🏦</span>
                    <p className="font-semibold text-gray-900">Bank Transfer</p>
                  </div>
                  <p className="text-xs text-gray-500">1-3 business days</p>
                </div>
                <div className="p-4 border border-gray-200 rounded-xl opacity-50">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">⚡</span>
                    <p className="font-medium text-gray-400">Instant</p>
                  </div>
                  <p className="text-xs text-gray-400">Coming Soon</p>
                </div>
              </div>
            </div>

            {/* Fee Info */}
            {amount && parseFloat(amount) > 0 && (
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Withdrawal amount</span>
                  <span className="text-gray-900 font-medium">{formatUSDC(parseFloat(amount))}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Processing fee (1%)</span>
                  <span className="text-red-500">-{formatUSDC(parseFloat(amount) * 0.01)}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between">
                  <span className="font-semibold text-gray-700">You'll receive</span>
                  <span className="font-bold text-green-600">{formatUSDC(parseFloat(amount) * 0.99)}</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={processing || !amount || parseFloat(amount) <= 0 || parseFloat(amount) > balance}
              className="w-full btn-gradient py-4 text-lg disabled:opacity-50"
            >
              {processing ? "Processing..." : "Withdraw Funds"}
            </button>
          </form>

          {/* Test Funds */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <button onClick={handleAddTestFunds} className="w-full btn-outline">
              + Add Test Funds (500 USDC)
            </button>
            <p className="text-xs text-center text-gray-400 mt-2">For testing on Stellar Testnet</p>
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <span className="text-lg">📜</span> Withdrawal History
            </h2>
          </div>
          
          {transactions.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <div className="text-4xl mb-2">💰</div>
              No withdrawals yet
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {transactions.map((tx) => (
                <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <span className="text-lg">↗️</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Withdrawal
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(tx.date).toLocaleDateString()} • {shortAddress(tx.id)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">-{formatUSDC(tx.amount)}</p>
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-xs font-medium">
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 rounded-2xl border border-blue-200 p-6">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span className="text-lg">💡</span> Need Help?
          </h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• Minimum withdrawal: $1.00 USDC</p>
            <p>• Processing fee: 1% of withdrawal amount</p>
            <p>• Processing time: 1-3 business days</p>
            <p>• Funds in escrow cannot be withdrawn until job completion</p>
            <p>• For support: support@stellarescrow.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
