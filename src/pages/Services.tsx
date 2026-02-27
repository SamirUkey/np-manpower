import { Users, HardHat, Briefcase, ShieldCheck, Sparkles, Factory } from 'lucide-react';
import Section from '../components/Section';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const services = [
    {
      icon: Users,
      title: 'Skilled Manpower Supply',
      description: 'We provide trained and skilled workers for specialized roles including technicians, electricians, plumbers, carpenters, and other technical positions requiring specific expertise.'
    },
    {
      icon: HardHat,
      title: 'Unskilled Labor Supply',
      description: 'Quick deployment of unskilled workers for construction sites, warehouses, loading/unloading operations, and general labor requirements across various industries.'
    },
    {
      icon: Briefcase,
      title: 'Contract Staffing',
      description: 'Flexible contract staffing solutions for short-term and long-term projects. We handle all HR compliance, payroll, and administrative tasks for contractual employees.'
    },
    {
      icon: ShieldCheck,
      title: 'Security Guards',
      description: 'Trained and licensed security personnel for residential, commercial, and industrial properties. All guards undergo thorough background verification and security training.'
    },
    {
      icon: Sparkles,
      title: 'Housekeeping Staff',
      description: 'Professional housekeeping and cleaning staff for offices, hotels, hospitals, and residential complexes. Trained in modern cleaning techniques and hygiene standards.'
    },
    {
      icon: Factory,
      title: 'Industrial Workforce',
      description: 'Specialized workforce for manufacturing plants and industrial facilities including machine operators, quality controllers, production assistants, and maintenance staff.'
    }
  ];

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive Manpower Solutions Tailored to Your Business Needs
          </p>
        </div>
      </section>

      <Section
        subtitle="What We Offer"
        title="Our Workforce Solutions"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              onLearnMore={() => onNavigate('contact')}
            />
          ))}
        </div>
      </Section>

      <Section className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            How Our Services Work
          </h2>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">1. Share Your Requirements</h3>
              <p className="text-gray-600 leading-relaxed">
                Contact us with your specific manpower needs including number of workers, skills required, duration, and location.
                Our team will understand your requirements in detail.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">2. We Source & Verify</h3>
              <p className="text-gray-600 leading-relaxed">
                Our recruitment team sources suitable candidates from our extensive database and conducts thorough background
                verification, document checks, and skill assessments.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">3. Quick Deployment</h3>
              <p className="text-gray-600 leading-relaxed">
                Once approved, we deploy the verified workers to your location with all necessary documentation and compliance
                requirements completed.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">4. Ongoing Support</h3>
              <p className="text-gray-600 leading-relaxed">
                We provide continuous support including worker management, replacement if needed, payroll processing, and
                compliance handling throughout the engagement period.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Manpower for Your Business?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get in touch with us today and let us help you build the perfect workforce
          </p>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => onNavigate('contact')}
          >
            Request a Quote
          </Button>
        </div>
      </Section>
    </div>
  );
}
