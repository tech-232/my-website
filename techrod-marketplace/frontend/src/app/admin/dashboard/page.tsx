'use client';

import { useEffect, useState } from 'react';
import { adminService } from '@/services/api';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingPayments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await adminService.getDashboardStats();
      setStats(response.data.stats || {});
    } catch (error) {
      toast.error('Failed to load admin stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-dark p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage TechRod Platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <AdminStatCard title="Total Users" value={stats.totalUsers} icon="👥" />
          <AdminStatCard title="Total Orders" value={stats.totalOrders} icon="📦" />
          <AdminStatCard title="Total Revenue" value={`$${stats.totalRevenue}`} icon="💰" />
          <AdminStatCard title="Pending Payments" value={stats.pendingPayments} icon="⏳" />
        </div>

        {/* Management Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AdminLink href="/hidden/admin-panel-secure-123/users" title="Manage Users" icon="👥" />
          <AdminLink href="/hidden/admin-panel-secure-123/orders" title="Manage Orders" icon="📦" />
          <AdminLink href="/hidden/admin-panel-secure-123/payments" title="Approve Payments" icon="💳" />
          <AdminLink href="/hidden/admin-panel-secure-123/services" title="Manage Services" icon="🛠️" />
          <AdminLink href="/hidden/admin-panel-secure-123/tools" title="Upload Tools" icon="📁" />
          <AdminLink href="/hidden/admin-panel-secure-123/fraud" title="Fraud Alerts" icon="⚠️" />
        </div>
      </div>
    </div>
  );
}

function AdminStatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: string;
}) {
  return (
    <div className="bg-secondary border border-gray-700 rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <p className="text-3xl font-bold text-white mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}

function AdminLink({
  href,
  title,
  icon,
}: {
  href: string;
  title: string;
  icon: string;
}) {
  return (
    <Link href={href}>
      <div className="bg-secondary border border-gray-700 rounded-2xl p-6 hover:border-primary transition cursor-pointer">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-gray-400 text-sm mt-2">Click to manage →</p>
      </div>
    </Link>
  );
}
