'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 -z-10"></div>

      <div className="container-custom py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Professional
              <span className="gradient-text"> Mobile Solutions</span>
            </h1>
            <p className="text-lg text-gray-400 mb-8">
              Unlock, repair, and manage mobile devices with our comprehensive GSM services.
              Network unlocking, IMEI repair, FRP removal, and remote support - all in one platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/register" className="btn-primary text-center">
                Get Started Free
              </Link>
              <Link href="/services" className="btn-secondary text-center">
                Explore Services
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-700">
              <div>
                <div className="text-2xl font-bold text-primary">10K+</div>
                <p className="text-sm text-gray-400">Active Users</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">50K+</div>
                <p className="text-sm text-gray-400">Orders Completed</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">99.5%</div>
                <p className="text-sm text-gray-400">Success Rate</p>
              </div>
            </div>
          </div>

          {/* Right - Illustration placeholder */}
          <div className="relative animate-slide-in">
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-12 border border-primary/30">
              <div className="aspect-square bg-dark/50 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📱</div>
                  <p className="text-gray-400">Mobile Unlocking Services</p>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute -bottom-4 -left-4 bg-secondary border border-primary/50 rounded-lg p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <span>✓</span>
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-primary">Fast Processing</p>
                  <p className="text-xs text-gray-400">24/7 Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
