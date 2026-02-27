import Hero from '../components/home/Hero';
import Highlights from '../components/home/Highlights';
import IndustriesServed from '../components/home/IndustriesServed';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Highlights />
      <IndustriesServed onNavigate={onNavigate} />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
