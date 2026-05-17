import { sequelize } from './config/database';
import { ServiceCategory, Service } from './models/Service';

export const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Create service categories
    const categories = await ServiceCategory.bulkCreate([
      {
        name: 'Samsung Unlock',
        description: 'Samsung device unlocking services',
        icon: '📱',
      },
      {
        name: 'Xiaomi Auth Services',
        description: 'Xiaomi authentication and MIUI services',
        icon: '🔐',
      },
      {
        name: 'Oppo / Vivo Services',
        description: 'Oppo and Vivo device services',
        icon: '⚙️',
      },
      {
        name: 'iPhone Services',
        description: 'Apple iPhone unlocking and services',
        icon: '🍎',
      },
      {
        name: 'FRP Removal',
        description: 'Factory Reset Protection removal',
        icon: '🔑',
      },
      {
        name: 'Bootloader Unlock',
        description: 'Device bootloader unlocking',
        icon: '🚀',
      },
      {
        name: 'Firmware Files',
        description: 'Firmware downloads and flashing',
        icon: '📦',
      },
      {
        name: 'IMEI Repair',
        description: 'IMEI checking and repair services',
        icon: '🔧',
      },
      {
        name: 'Server Credits',
        description: 'Server-based mobile services',
        icon: '☁️',
      },
      {
        name: 'Remote Technician Support',
        description: 'Live technician remote support',
        icon: '👨‍💻',
      },
      {
        name: 'Tool Rentals',
        description: 'Professional tool rentals',
        icon: '🛠️',
      },
      {
        name: 'Premium Membership',
        description: 'Premium membership plans',
        icon: '⭐',
      },
    ]);

    // Create services
    const services = [];

    // Samsung services
    services.push(
      await Service.create({
        categoryId: categories[0].id,
        name: 'Samsung Network Unlock',
        description: 'Full network unlock for Samsung devices',
        price: 25,
        basePrice: 15,
        serviceType: 'unlock',
        deliveryTime: '1-2 hours',
      }),
      await Service.create({
        categoryId: categories[0].id,
        name: 'Samsung FRP Removal',
        description: 'Remove Factory Reset Protection',
        price: 15,
        basePrice: 10,
        serviceType: 'repair',
        deliveryTime: '30 minutes',
      })
    );

    // Xiaomi services
    services.push(
      await Service.create({
        categoryId: categories[1].id,
        name: 'Xiaomi Account Removal',
        description: 'Remove Xiaomi/Mi account lock',
        price: 20,
        basePrice: 12,
        serviceType: 'unlock',
        deliveryTime: '1 hour',
      })
    );

    // iPhone services
    services.push(
      await Service.create({
        categoryId: categories[3].id,
        name: 'iPhone Network Unlock',
        description: 'Carrier unlock for all iPhone models',
        price: 35,
        basePrice: 20,
        serviceType: 'unlock',
        deliveryTime: '24 hours',
      })
    );

    // FRP services
    services.push(
      await Service.create({
        categoryId: categories[4].id,
        name: 'Universal FRP Removal',
        description: 'Remove FRP from any Android device',
        price: 10,
        basePrice: 5,
        serviceType: 'repair',
        deliveryTime: '30 minutes',
      })
    );

    // IMEI services
    services.push(
      await Service.create({
        categoryId: categories[7].id,
        name: 'IMEI Blacklist Check',
        description: 'Check if device is blacklisted',
        price: 5,
        basePrice: 2,
        serviceType: 'repair',
        deliveryTime: 'Instant',
      }),
      await Service.create({
        categoryId: categories[7].id,
        name: 'IMEI Repair Service',
        description: 'Repair or change IMEI number',
        price: 50,
        basePrice: 30,
        serviceType: 'repair',
        deliveryTime: '2-4 hours',
      })
    );

    // Server credits
    services.push(
      await Service.create({
        categoryId: categories[8].id,
        name: 'Server Credits 100',
        description: 'Server credits pack - 100 points',
        price: 100,
        basePrice: 100,
        serviceType: 'credit',
        deliveryTime: 'Instant',
      })
    );

    // Premium membership
    services.push(
      await Service.create({
        categoryId: categories[11].id,
        name: 'Premium Monthly',
        description: 'Monthly premium membership',
        price: 49,
        basePrice: 49,
        serviceType: 'support',
        deliveryTime: 'Instant',
      })
    );

    console.log(`✅ Seeded ${services.length} services`);
    console.log('✅ Database seeding completed!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  sequelize.sync().then(() => {
    seedDatabase()
      .then(() => process.exit(0))
      .catch((err) => {
        console.error(err);
        process.exit(1);
      });
  });
}

export default seedDatabase;
