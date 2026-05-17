'use client';

import Link from 'next/link';

const services = [
  {
    id: 1,
    name: 'Samsung Unlock',
    description: 'Network and account unlock for Samsung devices',
    icon: '🔓',
    color: 'from-blue-500/20 to-blue-600/20',
  },
  {
    id: 2,
    name: 'Xiaomi Auth Services',
    description: 'Complete Xiaomi authentication and Mi Account unlock',
    icon: '🔑',
    color: 'from-orange-500/20 to-orange-600/20',
  },
  {
    id: 3,
    name: 'Oppo / Vivo Services',
    description: 'Oppo and Vivo device unlock and repair services',
    icon: '🔧',
    color: 'from-purple-500/20 to-purple-600/20',
  },
  {
    id: 4,
    name: 'iPhone Services',
    description: 'iCloud removal, IMEI repair, and iOS services',
    icon: '🍎',
    color: 'from-gray-500/20 to-gray-600/20',
  },
  {
    id: 5,
    name: 'FRP Removal',
    description: 'Fast and reliable factory reset protection removal',
    icon: '🛡️',
    color: 'from-green-500/20 to-green-600/20',
  },
  {
    id: 6,
    name: 'Bootloader Unlock',
    description: 'Bootloader unlock and fastboot services',
    icon: '⚙️',
    color: 'from-red-500/20 to-red-600/20',
  },
  {
    id: 7,
    name: 'IMEI Repair',
    description: 'IMEI clean and repair services',
    icon: '📊',
    color: 'from-cyan-500/20 to-cyan-600/20',
  },
  {
    id: 8,
    name: 'Remote Support',
    description: 'Expert remote technician support sessions',
    icon: '👨‍💻',
    color: 'from-pink-500/20 to-pink-600/20',
  },
];

export default function Services() {
  return (
    <section className="py-20 container-custom">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Our Services</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Comprehensive mobile unlocking and repair services for all major brands
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <Link key={service.id} href={`/services/${service.id}`}>
            <div className={`card group cursor-pointer bg-gradient-to-br ${service.color}`}>
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="font-bold text-lg mb-2">{service.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{service.description}</p>
              <button className="text-primary hover:text-accent transition text-sm font-semibold">
                Learn More →
              </button>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/services" className="btn-primary">
          View All Services
        </Link>
      </div>
    </section>
  );
}
