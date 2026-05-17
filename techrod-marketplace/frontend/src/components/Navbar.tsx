'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="bg-secondary border-b border-gray-700 sticky top-0 z-50 blur-glass">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-dark font-bold text-sm">TR</span>
            </div>
            <span className="gradient-text font-bold text-xl">TechRod</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/services" className="text-light hover:text-primary transition">
              Services
            </Link>
            <Link href="/pricing" className="text-light hover:text-primary transition">
              Pricing
            </Link>
            <Link href="/blog" className="text-light hover:text-primary transition">
              Blog
            </Link>
            <Link href="/contact" className="text-light hover:text-primary transition">
              Contact
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <Link href="/dashboard" className="btn-secondary">
                  Dashboard
                </Link>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="btn-primary"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-primary hover:underline">
                  Login
                </Link>
                <Link href="/register" className="btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-700">
            <div className="flex flex-col gap-4 mt-4">
              <Link href="/services" className="text-light hover:text-primary">
                Services
              </Link>
              <Link href="/pricing" className="text-light hover:text-primary">
                Pricing
              </Link>
              <Link href="/blog" className="text-light hover:text-primary">
                Blog
              </Link>
              <Link href="/contact" className="text-light hover:text-primary">
                Contact
              </Link>
              <div className="flex gap-4 pt-4 border-t border-gray-700">
                <Link href="/login" className="btn-secondary flex-1">
                  Login
                </Link>
                <Link href="/register" className="btn-primary flex-1">
                  Register
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
