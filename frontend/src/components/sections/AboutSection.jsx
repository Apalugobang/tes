import React from 'react';
import { Leaf, Wallet, Users } from 'lucide-react';
import { aboutContent } from '../../data/mock';

const AboutSection = () => {
  const icons = {
    Kenyamanan: Leaf,
    'Harga Terjangkau': Wallet,
    Kebersamaan: Users
  };

  return (
    <section id="tentang" className="py-20 lg:py-28 bg-stone-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1703042200709-23afbb342e52?w=800&q=80" 
                alt="Suasana Lux Warkop"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-amber-100 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-amber-600 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-amber-700 font-medium text-sm tracking-wider uppercase mb-3 block">
              Tentang Kami
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-6 leading-tight">
              {aboutContent.title.replace('Tentang ', '')}
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-8">
              {aboutContent.story}
            </p>

            {/* Values */}
            <div className="space-y-4">
              {aboutContent.values.map((value, index) => {
                const Icon = icons[value.title] || Leaf;
                return (
                  <div 
                    key={index}
                    className="flex gap-4 p-4 rounded-xl bg-white border border-stone-200 shadow-sm hover:shadow-md hover:border-amber-200 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-amber-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-stone-800 mb-1">{value.title}</h3>
                      <p className="text-stone-500 text-sm">{value.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
