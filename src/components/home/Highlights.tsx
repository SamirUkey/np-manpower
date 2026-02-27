import { Users, Clock, ShieldCheck, Headset } from 'lucide-react';
import Section from '../Section';
import FeatureCard from '../FeatureCard';

export default function Highlights() {
  const highlights = [
    {
      icon: Users,
      title: 'Skilled Workforce',
      description: 'Trained and experienced professionals ready to meet your requirements'
    },
    {
      icon: Clock,
      title: 'Quick Deployment',
      description: 'Fast turnaround time to deploy workforce at your location'
    },
    {
      icon: ShieldCheck,
      title: 'Verified Staff',
      description: 'Complete background verification and documentation'
    },
    {
      icon: Headset,
      title: '24/7 Support',
      description: 'Round-the-clock assistance for all your manpower needs'
    }
  ];

  return (
    <Section
      subtitle="Why Choose Us"
      title="Your Trusted Manpower Partner"
      className="bg-gray-50"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {highlights.map((highlight, index) => (
          <FeatureCard key={index} {...highlight} />
        ))}
      </div>
    </Section>
  );
}
