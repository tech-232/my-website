'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-gray-700 mt-20">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-dark font-bold text-sm">TR</span>
              </div>
              <span className="gradient-text font-bold">TechRod</span>
            </div>
            <p className="text-gray-400 text-sm">
              Professional Mobile Unlocking, IMEI, Server & Remote GSM Services
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-light font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="/services/unlock" className="hover:text-primary transition">
                  Network Unlock
                </Link>
              </li>
              <li>
                <Link href="/services/frp" className="hover:text-primary transition">
                  FRP Removal
                </Link>
              </li>
              <li>
                <Link href="/services/imei" className="hover:text-primary transition">
                  IMEI Repair
                </Link>
              </li>
              <li>
                <Link href="/services/support" className="hover:text-primary transition">
                  Remote Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-light font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="/about" className="hover:text-primary transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-primary transition">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-light font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <span>📧</span>
                <a href="mailto:jameskalokoh0@gmail.com" className="hover:text-primary">
                  Email Support
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>💬</span>
                <a href="https://wa.me/23280661898" className="hover:text-primary" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>🔒</span>
                <Link href="/privacy" className="hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span>📋</span>
                <Link href="/terms" className="hover:text-primary">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 TechRod Mobile Solution. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-primary transition">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                Telegram
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
