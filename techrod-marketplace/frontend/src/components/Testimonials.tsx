'use client';

const testimonials = [
  {
    name: 'Ahmed Hassan',
    title: 'Mobile Technician',
    content: 'TechRod has transformed my business. Fast processing and excellent support!',
    rating: 5,
    image: '👨‍💼',
  },
  {
    name: 'Zainab Mohamed',
    title: 'Tech Reseller',
    content: 'Best platform for mobile services. Highly reliable and professional team.',
    rating: 5,
    image: '👩‍💼',
  },
  {
    name: 'John Okafor',
    title: 'Service Provider',
    content: 'Amazing API and great documentation. Integration was seamless.',
    rating: 5,
    image: '👨‍💻',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 container-custom">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Trusted by thousands of professionals worldwide
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-4xl">{testimonial.image}</div>
              <div>
                <h4 className="font-bold">{testimonial.name}</h4>
                <p className="text-sm text-gray-400">{testimonial.title}</p>
              </div>
            </div>
            <div className="flex gap-1 mb-4">
              {Array(testimonial.rating)
                .fill(0)
                .map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ⭐
                  </span>
                ))}
            </div>
            <p className="text-gray-400">{testimonial.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
