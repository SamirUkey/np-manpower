import { Star, Quote } from 'lucide-react';
import Section from '../Section';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      position: 'Operations Manager',
      company: 'ABC Construction Ltd.',
      text: 'NP Manpower Supply has been instrumental in helping us meet our workforce requirements. Their team is professional, responsive, and always delivers quality workers on time.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      position: 'HR Director',
      company: 'XYZ Manufacturing',
      text: 'We have been working with NP Manpower for over 3 years. Their background verification process is thorough, and the quality of workers they provide is consistently excellent.',
      rating: 5
    },
    {
      name: 'Amit Patel',
      position: 'Facility Manager',
      company: 'Global Logistics Hub',
      text: 'Outstanding service! They understood our requirements perfectly and provided trained workers who integrated seamlessly with our operations. Highly recommended.',
      rating: 5
    }
  ];

  return (
    <Section
      subtitle="Client Testimonials"
      title="What Our Clients Say"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative"
          >
            <Quote className="absolute top-6 right-6 text-orange-500 opacity-20" size={48} />

            <div className="flex mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} size={20} className="text-orange-500 fill-current" />
              ))}
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed relative z-10">
              "{testimonial.text}"
            </p>

            <div className="border-t pt-4">
              <p className="font-bold text-gray-900">{testimonial.name}</p>
              <p className="text-sm text-gray-600">{testimonial.position}</p>
              <p className="text-sm text-orange-500 font-semibold">{testimonial.company}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
