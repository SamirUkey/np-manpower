import { ArrowRight, Users } from 'lucide-react';
import Button from '../Button';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Users size={20} className="mr-2" />
              <span className="font-semibold">Trusted Workforce Solutions Since 2010</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Reliable Manpower Solutions for Your Business
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              We provide skilled and unskilled workforce to help your business thrive.
              From construction to manufacturing, we've got you covered.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => onNavigate('contact')}
                className="group"
              >
                Request Manpower
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onNavigate('services')}
                className="bg-white/10 backdrop-blur-sm border-white hover:bg-white hover:text-blue-900"
              >
                Our Services
              </Button>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500 rounded-2xl blur-3xl opacity-20"></div>
              <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                    <div>
                      <p className="text-blue-200 text-sm">Active Workers</p>
                      <p className="text-3xl font-bold">2,500+</p>
                    </div>
                    <Users size={48} className="text-orange-400" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                    <div>
                      <p className="text-blue-200 text-sm">Industries Served</p>
                      <p className="text-3xl font-bold">15+</p>
                    </div>
                    <div className="text-4xl">🏭</div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                    <div>
                      <p className="text-blue-200 text-sm">Client Satisfaction</p>
                      <p className="text-3xl font-bold">98%</p>
                    </div>
                    <div className="text-4xl">⭐</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
