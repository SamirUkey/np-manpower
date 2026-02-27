import { CheckCircle, Award, Globe, TrendingUp } from 'lucide-react';
import Section from '../Section';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: CheckCircle,
      title: 'Experienced Team',
      description: 'Over 15 years of experience in manpower supply and staffing solutions across various industries.'
    },
    {
      icon: Award,
      title: 'Background Verified Workers',
      description: 'All our workers undergo thorough background checks, document verification, and skill assessment.'
    },
    {
      icon: Globe,
      title: 'Pan-India Service',
      description: 'We provide workforce solutions across major cities and industrial hubs throughout India.'
    },
    {
      icon: TrendingUp,
      title: 'Competitive Pricing',
      description: 'Best-in-class pricing with transparent billing and no hidden costs for all our services.'
    }
  ];

  return (
    <Section
      subtitle="Why NP Manpower"
      title="Why Choose Us"
      className="bg-gray-50"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className="flex gap-6 bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
          >
            <div className="flex-shrink-0">
              <div className="bg-blue-900 text-white w-14 h-14 rounded-lg flex items-center justify-center">
                <reason.icon size={28} />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
              <p className="text-gray-600 leading-relaxed">{reason.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
