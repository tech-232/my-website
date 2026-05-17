'use client';

import Link from 'next/link';

export default function CTA() {
  return (
    <section className="py-20 container-custom">
      <div className="bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/50 rounded-2xl p-12 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Join thousands of professionals using TechRod to unlock, repair, and manage mobile devices.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/register" className="btn-primary">
            Create Free Account
          </Link>
          <a
            href="https://wa.me/23280661898"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Contact Sales
          </a>
        </div>

        <p className="text-gray-400 text-sm mt-8">
          No credit card required. Start unlocking within minutes.
        </p>
      </div>
    </section>
  );
}
