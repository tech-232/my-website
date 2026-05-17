'use client';

import { useEffect, useState } from 'react';
import { walletService, paymentService } from '@/services/api';
import { Wallet, WalletTransaction } from '@/types';
import toast from 'react-hot-toast';

export default function WalletPage() {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('crypto');

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    try {
      const [balanceRes, transRes] = await Promise.all([
        walletService.getBalance(),
        walletService.getTransactions(),
      ]);

      setWallet(balanceRes.data);
      setTransactions(transRes.data.transactions || []);
    } catch (error) {
      console.error('Failed to load wallet:', error);
      toast.error('Failed to load wallet data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      toast.error('Invalid amount');
      return;
    }

    try {
      if (paymentMethod === 'crypto') {
        const response = await paymentService.cryptoPayment({
          amount: depositAmount,
        });
        // Redirect to Binance payment
        window.location.href = response.data.paymentUri;
      } else if (paymentMethod === 'bank') {
        const response = await paymentService.bankTransfer({
          amount: depositAmount,
        });
        toast.success('Bank details sent to your email');
      } else if (paymentMethod === 'mobile') {
        const response = await paymentService.mobileMoney({
          amount: depositAmount,
        });
        toast.success('Mobile money payment initiated');
      }

      setShowDepositModal(false);
      setDepositAmount('');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Deposit failed');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading wallet...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Wallet</h1>

      {/* Balance Card */}
      {wallet && (
        <div className="bg-gradient-to-br from-primary to-cyan-600 rounded-2xl p-8 text-black">
          <p className="text-lg font-semibold opacity-90">Current Balance</p>
          <p className="text-5xl font-bold my-4">${wallet.balance.toFixed(2)}</p>
          <div className="flex justify-between text-sm opacity-80">
            <div>
              <p>Total Deposited</p>
              <p className="font-semibold">${wallet.totalDeposited.toFixed(2)}</p>
            </div>
            <div>
              <p>Total Spent</p>
              <p className="font-semibold">${wallet.totalSpent.toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => setShowDepositModal(true)}
          className="py-3 bg-gradient-primary text-black font-semibold rounded-lg hover:shadow-lg transition"
        >
          Add Funds
        </button>
        <button className="py-3 bg-gray-800 text-gray-300 font-semibold rounded-lg hover:bg-gray-700 transition">
          Withdraw
        </button>
        <button className="py-3 bg-gray-800 text-gray-300 font-semibold rounded-lg hover:bg-gray-700 transition">
          Download Invoice
        </button>
      </div>

      {/* Transactions */}
      <div className="bg-secondary border border-gray-700 rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-white mb-6">Transaction History</h2>

        {transactions.length > 0 ? (
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-gray-800 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-xl">
                    {transaction.type === 'deposit'
                      ? '📥'
                      : transaction.type === 'purchase'
                      ? '🛒'
                      : '📤'}
                  </div>
                  <div>
                    <p className="font-semibold text-white capitalize">{transaction.type}</p>
                    <p className="text-gray-400 text-sm">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`text-lg font-bold ${
                      transaction.type === 'deposit' ? 'text-green-400' : 'text-red-400'
                    }`}
                  >
                    {transaction.type === 'deposit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </p>
                  <span className="text-xs text-gray-400 capitalize">{transaction.status}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-8">No transactions yet</p>
        )}
      </div>

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-secondary border border-gray-700 rounded-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-white mb-6">Add Funds to Wallet</h2>

            <form onSubmit={handleDeposit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Amount</label>
                <input
                  type="number"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  placeholder="Enter amount in USD"
                  min="1"
                  step="0.01"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary outline-none text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary outline-none text-white"
                >
                  <option value="crypto">Crypto (Binance)</option>
                  <option value="bank">Bank Transfer</option>
                  <option value="mobile">Mobile Money</option>
                </select>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-primary text-black font-semibold rounded-lg hover:shadow-lg transition"
                >
                  Proceed
                </button>
                <button
                  type="button"
                  onClick={() => setShowDepositModal(false)}
                  className="flex-1 py-3 bg-gray-800 text-gray-300 font-semibold rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
