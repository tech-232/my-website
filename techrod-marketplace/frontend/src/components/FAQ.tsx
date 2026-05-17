'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How long does a typical unlock service take?',
    answer: 'Most unlock services are completed within 24-48 hours. Some services like FRP removal are instant.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept crypto (Binance), bank transfers, mobile money, and manual payments.',
  },
  {
    question: 'Is there a guarantee on your services?',
    answer: 'Yes, all our services come with a satisfaction guarantee. If we cannot complete your order, you get a full refund.',
  },
  {
    question: 'Can I track my order?',
    answer: 'Yes, you can track your order in real-time from your dashboard.',
  },
  {
    question: 'Do you provide API access for resellers?',
    answer: 'Yes, we have a comprehensive API for resellers and enterprise clients.',
  },
  {
    question: 'How can I contact support?',
    answer: 'You can reach our support team via WhatsApp +23280661898, email jameskalokoh0@gmail.com, or live chat.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-secondary/50">
      <div className="container-custom max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-400">
            Find answers to common questions about our services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="card">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center"
              >
                <h3 className="text-lg font-semibold text-left">{faq.question}</h3>
                <span
                  className={`text-primary transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </button>

              {openIndex === index && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
