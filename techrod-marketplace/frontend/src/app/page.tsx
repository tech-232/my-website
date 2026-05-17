'use client';

import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import FAQ from '@/components/FAQ';

export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <Features />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
}
