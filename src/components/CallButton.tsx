import { Phone } from 'lucide-react';

export default function CallButton() {
  return (
    <a
      href="tel:+919876543210"
      className="fixed bottom-6 left-6 bg-blue-900 text-white p-4 rounded-full shadow-2xl hover:bg-blue-800 transition-all duration-300 z-50 hover:scale-110 group"
      aria-label="Call us now"
    >
      <Phone size={28} className="group-hover:rotate-12 transition-transform duration-300" />
    </a>
  );
}
