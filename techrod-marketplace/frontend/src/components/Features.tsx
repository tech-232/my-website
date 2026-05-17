'use client';

const features = [
  {
    title: 'Real-time Tracking',
    description: 'Track your order progress in real-time with detailed status updates',
    icon: '📍',
  },
  {
    title: 'Secure Payment',
    description: 'Multiple payment options including crypto, bank transfer, and mobile money',
    icon: '💳',
  },
  {
    title: '24/7 Support',
    description: 'Round-the-clock support via WhatsApp, email, and live chat',
    icon: '🎧',
  },
  {
    title: 'API Access',
    description: 'Powerful API for resellers and enterprise clients',
    icon: '⚡',
  },
  {
    title: 'Tool Download',
    description: 'Access premium tools and firmware files instantly',
    icon: '⬇️',
  },
  {
    title: 'Wallet System',
    description: 'Credit-based wallet system for seamless transactions',
    icon: '💰',
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose TechRod?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Industry-leading features designed to help you succeed
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
