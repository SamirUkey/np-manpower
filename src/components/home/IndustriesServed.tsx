import { Building2, Factory, Warehouse, ShieldAlert, Sparkles, ShoppingBag } from 'lucide-react';
import Section from '../Section';
import Button from '../Button';

interface IndustriesServedProps {
  onNavigate: (page: string) => void;
}

export default function IndustriesServed({ onNavigate }: IndustriesServedProps) {
  const industries = [
    { icon: Building2, name: 'Construction', color: 'bg-blue-500' },
    { icon: Factory, name: 'Manufacturing', color: 'bg-orange-500' },
    { icon: Warehouse, name: 'Warehousing', color: 'bg-purple-500' },
    { icon: ShieldAlert, name: 'Security Services', color: 'bg-red-500' },
    { icon: Sparkles, name: 'Facility Management', color: 'bg-green-500' },
    { icon: ShoppingBag, name: 'Retail', color: 'bg-pink-500' }
  ];

  return (
    <Section
      subtitle="Our Expertise"
      title="Industries We Serve"
    >
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
        {industries.map((industry, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 text-center hover:-translate-y-2"
          >
            <div className={`${industry.color} text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
              <industry.icon size={28} />
            </div>
            <h3 className="font-semibold text-gray-900 text-sm">{industry.name}</h3>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Button
          variant="primary"
          size="lg"
          onClick={() => onNavigate('industries')}
        >
          View All Industries
        </Button>
      </div>
    </Section>
  );
}
