import { Target, Eye, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const process = [
    { step: '01', title: 'Requirement Analysis', description: 'We understand your specific workforce needs and requirements' },
    { step: '02', title: 'Candidate Sourcing', description: 'Our team identifies and screens qualified candidates from our database' },
    { step: '03', title: 'Verification', description: 'Complete background checks and document verification process' },
    { step: '04', title: 'Deployment', description: 'Quick deployment of verified workers to your location' }
  ];

  const team = [
    { name: 'Naveen Patel', role: 'Founder & CEO', experience: '20+ years in HR & Staffing' },
    { name: 'Priya Singh', role: 'Operations Head', experience: '15+ years in Workforce Management' },
    { name: 'Rahul Sharma', role: 'Business Development', experience: '12+ years in B2B Sales' },
    { name: 'Anjali Mehta', role: 'HR Manager', experience: '10+ years in Recruitment' }
  ];

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">About NP Manpower Supply</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Your Trusted Partner in Workforce Solutions Since 2010
          </p>
        </div>
      </section>

      <Section
        subtitle="Our Story"
        title="Company Overview"
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            NP Manpower Supply was established in 2010 with a vision to bridge the gap between businesses and quality workforce.
            Over the years, we have grown to become one of the leading manpower supply companies in India, serving over 500+ clients
            across various industries.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            We specialize in providing skilled and unskilled workforce solutions to businesses of all sizes. Our extensive database
            of verified workers, combined with our efficient recruitment process, ensures that we can meet your manpower requirements
            quickly and effectively.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            With a team of experienced professionals and a commitment to quality, we have successfully deployed over 2,500+ workers
            across different sectors including construction, manufacturing, logistics, security, and facility management.
          </p>
        </div>
      </Section>

      <Section
        className="bg-gray-50"
        subtitle="Our Values"
        title="Mission & Vision"
      >
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To provide reliable, skilled, and verified workforce solutions that help businesses achieve their operational goals
              while creating meaningful employment opportunities for workers across India.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="bg-blue-900 text-white w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Eye size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To become India's most trusted manpower supply company, known for excellence in service delivery, worker welfare,
              and innovative workforce solutions that drive business growth.
            </p>
          </div>
        </div>
      </Section>

      <Section
        subtitle="How We Work"
        title="Our Process"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {process.map((item, index) => (
            <div key={index} className="relative">
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                <div className="text-5xl font-bold text-orange-500 opacity-20 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
              {index < process.length - 1 && (
                <ArrowRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-orange-500" size={24} />
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="primary"
            size="lg"
            onClick={() => onNavigate('contact')}
          >
            Get Started Today
          </Button>
        </div>
      </Section>

      <Section
        className="bg-gray-50"
        subtitle="Meet Our Team"
        title="Leadership Team"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="bg-gradient-to-br from-blue-900 to-blue-800 h-48 flex items-center justify-center">
                <Users size={64} className="text-white opacity-50" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-orange-500 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Workforce?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of businesses that trust NP Manpower Supply for their workforce needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onNavigate('contact')}
            >
              Request Manpower
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate('services')}
              className="bg-white/10 backdrop-blur-sm border-white hover:bg-white hover:text-blue-900"
            >
              View Services
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
