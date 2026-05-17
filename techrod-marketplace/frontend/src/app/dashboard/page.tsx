'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Order {
  id: string;
  service: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  amount: number;
  date: string;
}

const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    service: 'Samsung Network Unlock',
    status: 'completed',
    amount: 25.0,
    date: '2026-05-10',
  },
  {
    id: 'ORD-002',
    service: 'iPhone iCloud Removal',
    status: 'processing',
    amount: 45.0,
    date: '2026-05-14',
  },
];

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'tickets' | 'wallet'>('overview');
  const [walletBalance] = useState(150.5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400';
      case 'processing':
        return 'text-yellow-400';
      case 'pending':
        return 'text-blue-400';
      default:
        return 'text-red-400';
    }
  };

  return (
    <div className="min-h-screen">
      <div className="container-custom py-12">
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="card">
            <p className="text-gray-400 mb-2">Wallet Balance</p>
            <div className="text-3xl font-bold text-primary">${walletBalance.toFixed(2)}</div>
            <Link href="/dashboard/wallet" className="text-sm text-primary hover:underline mt-2">
              Add Funds →
            </Link>
          </div>

          <div className="card">
            <p className="text-gray-400 mb-2">Total Orders</p>
            <div className="text-3xl font-bold">5</div>
            <p className="text-sm text-gray-400 mt-2">2 pending</p>
          </div>

          <div className="card">
            <p className="text-gray-400 mb-2">Success Rate</p>
            <div className="text-3xl font-bold text-green-400">100%</div>
            <p className="text-sm text-gray-400 mt-2">All orders complete</p>
          </div>

          <div className="card">
            <p className="text-gray-400 mb-2">Total Spent</p>
            <div className="text-3xl font-bold">$250.00</div>
            <p className="text-sm text-gray-400 mt-2">Lifetime</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-4 border-b border-gray-700">
          {['overview', 'orders', 'tickets', 'wallet'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`pb-4 font-semibold capitalize transition ${
                activeTab === tab
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-400 hover:text-light'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
              <div className="space-y-4">
                {mockOrders.map((order) => (
                  <div key={order.id} className="card flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold">{order.service}</h4>
                      <p className="text-sm text-gray-400">{order.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${order.amount.toFixed(2)}</p>
                      <p className={`text-sm ${getStatusColor(order.status)} capitalize`}>
                        {order.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">All Orders</h2>
                <Link href="/order/new" className="btn-primary">
                  New Order
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-gray-700">
                    <tr>
                      <th className="text-left py-4 px-4 font-semibold">Order ID</th>
                      <th className="text-left py-4 px-4 font-semibold">Service</th>
                      <th className="text-left py-4 px-4 font-semibold">Amount</th>
                      <th className="text-left py-4 px-4 font-semibold">Date</th>
                      <th className="text-left py-4 px-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockOrders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-700 hover:bg-secondary/50">
                        <td className="py-4 px-4">{order.id}</td>
                        <td className="py-4 px-4">{order.service}</td>
                        <td className="py-4 px-4">${order.amount.toFixed(2)}</td>
                        <td className="py-4 px-4">{order.date}</td>
                        <td className={`py-4 px-4 ${getStatusColor(order.status)}`}>
                          {order.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'tickets' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Support Tickets</h2>
                <Link href="/ticket/new" className="btn-primary">
                  Create Ticket
                </Link>
              </div>
              <div className="text-center py-12">
                <p className="text-gray-400">No support tickets yet</p>
              </div>
            </div>
          )}

          {activeTab === 'wallet' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Wallet</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card bg-gradient-to-br from-primary/20 to-accent/20">
                  <p className="text-gray-400 mb-2">Current Balance</p>
                  <div className="text-4xl font-bold text-primary mb-6">
                    ${walletBalance.toFixed(2)}
                  </div>
                  <button className="btn-primary w-full">Add Funds</button>
                </div>

                <div className="card">
                  <h4 className="font-semibold mb-4">Payment Methods</h4>
                  <div className="space-y-2 text-sm text-gray-400">
                    <p>💳 Crypto (Binance)</p>
                    <p>🏦 Bank Transfer</p>
                    <p>📱 Mobile Money</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
