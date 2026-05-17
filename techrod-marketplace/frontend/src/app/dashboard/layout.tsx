'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store';
import { userService, walletService } from '@/services/api';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [walletBalance, setWalletBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    const loadWallet = async () => {
      try {
        const response = await walletService.getBalance();
        setWalletBalance(response.data.balance);
      } catch (error) {
        console.error('Failed to load wallet:', error);
      } finally {
        setLoading(false);
      }
    };

    loadWallet();
  }, [isAuthenticated, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-dark">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gradient-dark">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-secondary border-r border-gray-700 transition-all duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b border-gray-700">
          <Link href="/dashboard" className="text-2xl font-bold text-primary">
            {sidebarOpen ? 'TechRod' : '⚙️'}
          </Link>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto py-4 space-y-2 px-2">
          <SidebarItem href="/dashboard" icon="📊" label="Dashboard" open={sidebarOpen} />
          <SidebarItem href="/dashboard/services" icon="🛠️" label="Services" open={sidebarOpen} />
          <SidebarItem href="/dashboard/orders" icon="📦" label="Orders" open={sidebarOpen} />
          <SidebarItem href="/dashboard/wallet" icon="💰" label="Wallet" open={sidebarOpen} />
          <SidebarItem href="/dashboard/tickets" icon="🎫" label="Support" open={sidebarOpen} />
          {user?.accountType === 'reseller' && (
            <SidebarItem href="/dashboard/api" icon="🔌" label="API" open={sidebarOpen} />
          )}
        </nav>

        {/* Toggle Button */}
        <div className="border-t border-gray-700 p-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition text-gray-300"
          >
            {sidebarOpen ? '←' : '→'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="h-20 bg-secondary border-b border-gray-700 flex items-center justify-between px-8">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>

          <div className="flex items-center gap-6">
            {/* Wallet Balance */}
            <div className="text-right">
              <p className="text-gray-400 text-sm">Wallet Balance</p>
              <p className="text-xl font-bold text-primary">${walletBalance.toFixed(2)}</p>
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-white font-semibold">{user?.fullName}</p>
                <p className="text-gray-400 text-sm">{user?.accountType}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-black font-bold">
                {user?.fullName?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({
  href,
  icon,
  label,
  open,
}: {
  href: string;
  icon: string;
  label: string;
  open: boolean;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition text-gray-300 hover:text-primary"
    >
      <span className="text-xl">{icon}</span>
      {open && <span className="text-sm font-medium">{label}</span>}
    </Link>
  );
}
