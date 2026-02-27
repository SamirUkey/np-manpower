import { Building2, Factory, Warehouse, ShieldAlert, Sparkles, ShoppingBag, Utensils, Heart, BookOpen, Plane, Building, Truck } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';

interface IndustriesProps {
  onNavigate: (page: string) => void;
}

export default function Industries({ onNavigate }: IndustriesProps) {
  const industries = [
    {
      icon: Building2,
      name: 'Construction',
      description: 'Skilled and unskilled workers for construction projects including masons, carpenters, electricians, plumbers, and general labor.',
      roles: ['Site Supervisors', 'Masons', 'Carpenters', 'Electricians', 'Helpers']
    },
    {
      icon: Warehouse,
      name: 'Logistics & Warehousing',
      description: 'Trained personnel for warehouse operations, inventory management, loading/unloading, and material handling.',
      roles: ['Warehouse Assistants', 'Forklift Operators', 'Packers', 'Loaders', 'Inventory Staff']
    },
    {
      icon: Factory,
      name: 'Manufacturing',
      description: 'Experienced workers for production lines, quality control, machine operation, and maintenance in manufacturing facilities.',
      roles: ['Machine Operators', 'Quality Controllers', 'Production Staff', 'Maintenance Technicians', 'Supervisors']
    },
    {
      icon: Utensils,
      name: 'Hospitality',
      description: 'Professional staff for hotels, restaurants, and hospitality businesses including housekeeping, kitchen staff, and service personnel.',
      roles: ['Housekeeping Staff', 'Kitchen Helpers', 'Waiters', 'Cooks', 'Cleaners']
    },
    {
      icon: Sparkles,
      name: 'Facility Management',
      description: 'Trained staff for facility maintenance, housekeeping, cleaning, and general building management services.',
      roles: ['Housekeepers', 'Janitors', 'Maintenance Staff', 'Security Guards', 'Gardeners']
    },
    {
      icon: ShoppingBag,
      name: 'Retail',
      description: 'Customer-facing staff and backend support for retail stores, malls, and shopping centers.',
      roles: ['Sales Associates', 'Cashiers', 'Stock Clerks', 'Store Helpers', 'Security Guards']
    },
    {
      icon: Heart,
      name: 'Healthcare',
      description: 'Support staff for hospitals, clinics, and healthcare facilities including housekeeping, patient care assistants, and maintenance.',
      roles: ['Patient Care Assistants', 'Housekeeping Staff', 'Ward Boys', 'Maintenance Staff', 'Security Personnel']
    },
    {
      icon: BookOpen,
      name: 'Education',
      description: 'Support staff for schools, colleges, and educational institutions including maintenance, housekeeping, and security.',
      roles: ['Housekeeping Staff', 'Security Guards', 'Maintenance Workers', 'Lab Assistants', 'Helpers']
    },
    {
      icon: ShieldAlert,
      name: 'Security Services',
      description: 'Trained and licensed security personnel for residential, commercial, and industrial properties.',
      roles: ['Security Guards', 'Supervisors', 'Bouncers', 'Patrol Officers', 'CCTV Operators']
    },
    {
      icon: Building,
      name: 'Real Estate',
      description: 'Staff for property management, maintenance, housekeeping, and security services for residential and commercial properties.',
      roles: ['Maintenance Staff', 'Housekeepers', 'Security Guards', 'Gardeners', 'Electricians']
    },
    {
      icon: Truck,
      name: 'Transportation',
      description: 'Drivers, helpers, and support staff for transportation and logistics companies.',
      roles: ['Drivers', 'Delivery Boys', 'Helpers', 'Loaders', 'Warehouse Staff']
    },
    {
      icon: Plane,
      name: 'Aviation',
      description: 'Ground support staff for airports and aviation facilities including housekeeping, maintenance, and cargo handling.',
      roles: ['Ground Staff', 'Cargo Handlers', 'Housekeeping Staff', 'Maintenance Workers', 'Security Personnel']
    }
  ];

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Industries We Serve</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Providing Specialized Workforce Solutions Across Multiple Sectors
          </p>
        </div>
      </section>

      <Section
        subtitle="Our Expertise"
        title="Workforce Solutions for Every Industry"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-6 text-white">
                <industry.icon size={48} className="mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-bold">{industry.name}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4 leading-relaxed">{industry.description}</p>
                <div className="border-t pt-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Available Roles:</p>
                  <div className="flex flex-wrap gap-2">
                    {industry.roles.map((role, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-orange-50 text-orange-700 px-3 py-1 rounded-full"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Don't See Your Industry?
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            We work with businesses across many more sectors. If you don't see your industry listed,
            don't worry! Get in touch with us to discuss your specific workforce requirements, and we'll
            find the right solution for you.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => onNavigate('contact')}
          >
            Contact Us Today
          </Button>
        </div>
      </Section>

      <Section>
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold mb-2">500+</p>
              <p className="text-blue-100">Companies Served</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">2,500+</p>
              <p className="text-blue-100">Active Workers</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">15+</p>
              <p className="text-blue-100">Industries Covered</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
