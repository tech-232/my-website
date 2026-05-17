'use client';

import { useEffect, useState } from 'react';
import { serviceService, orderService } from '@/services/api';
import { Service, ServiceCategory } from '@/types';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function ServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderData, setOrderData] = useState({
    deviceType: '',
    deviceModel: '',
    imei: '',
    notes: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [servicesRes, categoriesRes] = await Promise.all([
        serviceService.getAll(),
        serviceService.getCategories(),
      ]);

      setServices(servicesRes.data.services || []);
      setCategories(categoriesRes.data.categories || []);
    } catch (error) {
      console.error('Failed to load services:', error);
      toast.error('Failed to load services');
    } finally {
      setLoading(false);
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedService) return;

    try {
      const response = await orderService.create({
        serviceId: selectedService.id,
        ...orderData,
      });

      toast.success('Order created successfully!');
      setShowOrderForm(false);
      router.push(`/dashboard/orders/${response.data.order.id}`);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to create order');
    }
  };

  const filteredServices =
    selectedCategory === 'all'
      ? services
      : services.filter((s) => s.categoryId === selectedCategory);

  if (loading) {
    return <div className="text-center py-8">Loading services...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Our Services</h1>
        <p className="text-gray-400">Professional mobile unlocking, IMEI, and GSM services</p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-6 py-2 rounded-lg whitespace-nowrap font-semibold transition ${
            selectedCategory === 'all'
              ? 'bg-gradient-primary text-black'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          All Services
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-6 py-2 rounded-lg whitespace-nowrap font-semibold transition ${
              selectedCategory === cat.id
                ? 'bg-gradient-primary text-black'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="bg-secondary border border-gray-700 rounded-2xl p-6 hover:border-primary transition"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{service.name}</h3>
                <p className="text-gray-400 text-sm mt-1">{service.serviceType}</p>
              </div>
              <span className="text-2xl">🔧</span>
            </div>

            <p className="text-gray-400 text-sm mb-4">{service.description}</p>

            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-gray-500 text-xs">Price</p>
                <p className="text-2xl font-bold text-primary">${service.price}</p>
              </div>
              {service.deliveryTime && (
                <div className="text-right">
                  <p className="text-gray-500 text-xs">Delivery</p>
                  <p className="text-sm font-semibold text-white">{service.deliveryTime}</p>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                setSelectedService(service);
                setShowOrderForm(true);
              }}
              className="w-full py-3 bg-gradient-primary text-black font-semibold rounded-lg hover:shadow-lg transition"
            >
              Order Now
            </button>
          </div>
        ))}
      </div>

      {/* Order Modal */}
      {showOrderForm && selectedService && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-secondary border border-gray-700 rounded-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-white mb-6">Order {selectedService.name}</h2>

            <form onSubmit={handleOrderSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Device Type</label>
                <input
                  type="text"
                  placeholder="e.g., Samsung Galaxy S21"
                  value={orderData.deviceType}
                  onChange={(e) => setOrderData({ ...orderData, deviceType: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary outline-none text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">IMEI</label>
                <input
                  type="text"
                  placeholder="15-digit IMEI number"
                  value={orderData.imei}
                  onChange={(e) => setOrderData({ ...orderData, imei: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary outline-none text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Additional Notes
                </label>
                <textarea
                  placeholder="Any special requirements..."
                  value={orderData.notes}
                  onChange={(e) => setOrderData({ ...orderData, notes: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary outline-none text-white h-24 resize-none"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-primary text-black font-semibold rounded-lg hover:shadow-lg transition"
                >
                  Confirm Order
                </button>
                <button
                  type="button"
                  onClick={() => setShowOrderForm(false)}
                  className="flex-1 py-3 bg-gray-800 text-gray-300 font-semibold rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
