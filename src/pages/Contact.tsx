import { useState, FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    phone: '',
    email: '',
    serviceRequired: '',
    numberOfWorkers: '',
    location: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const serviceOptions = [
    'Skilled Manpower Supply',
    'Unskilled Labor Supply',
    'Contract Staffing',
    'Security Guards',
    'Housekeeping Staff',
    'Industrial Workforce',
    'Other'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData.contactPerson.trim()) {
      newErrors.contactPerson = 'Contact person name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.serviceRequired) {
      newErrors.serviceRequired = 'Please select a service';
    }

    if (!formData.numberOfWorkers.trim()) {
      newErrors.numberOfWorkers = 'Number of workers is required';
    } else if (isNaN(Number(formData.numberOfWorkers)) || Number(formData.numberOfWorkers) < 1) {
      newErrors.numberOfWorkers = 'Please enter a valid number';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  setIsSubmitting(true);

  try {
    await emailjs.send(
      'service_evgp23m',
      'template_h3ksoeu',
      {
        company_name: formData.companyName,
        contact_person: formData.contactPerson,
        phone: formData.phone,
        email: formData.email,
        service_required: formData.serviceRequired,
        number_of_workers: formData.numberOfWorkers,
        location: formData.location,
        message: formData.message,
      },
      'd9VMRn4w-44Ut9XVF'
    );

    setIsSuccess(true);

    setFormData({
      companyName: '',
      contactPerson: '',
      phone: '',
      email: '',
      serviceRequired: '',
      numberOfWorkers: '',
      location: '',
      message: '',
    });

  } catch (error) {
    console.error('Email failed:', error);
    alert('Failed to send request. Please try again.');
  } finally {
    setIsSubmitting(false);
    setTimeout(() => setIsSuccess(false), 5000);
  }
};

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Get in Touch - We're Here to Help Build Your Perfect Workforce
          </p>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Request Manpower</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Fill out the form below with your requirements, and our team will get back to you within 24 hours
              with a customized solution for your workforce needs.
            </p>

            {isSuccess && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6 flex items-start gap-4">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-green-900 mb-1">Thank You!</p>
                  <p className="text-green-700">
                    Your request has been submitted successfully. Our team will contact you shortly.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => handleChange('companyName', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.companyName ? 'border-red-500' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-blue-900`}
                  placeholder="Your company name"
                />
                {errors.companyName && (
                  <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Contact Person *
                </label>
                <input
                  type="text"
                  value={formData.contactPerson}
                  onChange={(e) => handleChange('contactPerson', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.contactPerson ? 'border-red-500' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-blue-900`}
                  placeholder="Your full name"
                />
                {errors.contactPerson && (
                  <p className="text-red-500 text-sm mt-1">{errors.contactPerson}</p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-blue-900`}
                    placeholder="10-digit mobile number"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-blue-900`}
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Service Required *
                </label>
                <select
                  value={formData.serviceRequired}
                  onChange={(e) => handleChange('serviceRequired', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.serviceRequired ? 'border-red-500' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-blue-900`}
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.serviceRequired && (
                  <p className="text-red-500 text-sm mt-1">{errors.serviceRequired}</p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Number of Workers *
                  </label>
                  <input
                    type="number"
                    value={formData.numberOfWorkers}
                    onChange={(e) => handleChange('numberOfWorkers', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.numberOfWorkers ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-blue-900`}
                    placeholder="e.g., 10"
                    min="1"
                  />
                  {errors.numberOfWorkers && (
                    <p className="text-red-500 text-sm mt-1">{errors.numberOfWorkers}</p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.location ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-blue-900`}
                    placeholder="City or site location"
                  />
                  {errors.location && (
                    <p className="text-red-500 text-sm mt-1">{errors.location}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Additional Requirements
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Any specific requirements or details..."
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </Button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-500 p-3 rounded-lg flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Phone</p>
                    <a href="tel:+919876543210" className="text-blue-100 hover:text-white transition-colors">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-500 p-3 rounded-lg flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Email</p>
                    <a href="mailto:info@npmanpower.com" className="text-blue-100 hover:text-white transition-colors">
                      info@npmanpower.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-500 p-3 rounded-lg flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Address</p>
                    <p className="text-blue-100">
                      123 Business Complex<br />
                      Andheri East, Mumbai<br />
                      Maharashtra 400069, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-500 p-3 rounded-lg flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Business Hours</p>
                    <p className="text-blue-100">
                      Monday - Saturday: 9:00 AM - 6:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quick Response</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Need immediate assistance? Call us directly for urgent manpower requirements.
                Our team is available to help you find the right workforce solution.
              </p>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center text-orange-500 font-semibold hover:text-orange-600 transition-colors"
              >
                <Phone size={20} className="mr-2" />
                Call Now: +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
