import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onLearnMore?: () => void;
}

export default function ServiceCard({ icon: Icon, title, description, onLearnMore }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 group hover:-translate-y-2">
      <div className="bg-blue-900 text-white w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
        <Icon size={32} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
      <button
        onClick={onLearnMore}
        className="text-blue-900 font-semibold hover:text-orange-500 transition-colors duration-300 flex items-center"
      >
        Learn More
        <span className="ml-2 group-hover:ml-4 transition-all duration-300">→</span>
      </button>
    </div>
  );
}
