import React from 'react';
import { MapPin, Phone, Clock, Star, ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { businessInfo } from '../../data/mock';

const HeroSection = () => {
  const scrollToMenu = () => {
    const element = document.querySelector('#menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="beranda" className="relative min-h-screen flex items-center pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-stone-900">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1678529983234-05ebdab68cd1?w=1920&q=80")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/80 via-stone-900/60 to-stone-900" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="flex items-center gap-3 mb-6">
            <Badge className="bg-amber-700/30 text-amber-300 border-amber-700/50 hover:bg-amber-700/40">
              <Clock className="w-3 h-3 mr-1" />
              Buka Setiap Hari
            </Badge>
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="w-4 h-4 fill-amber-400" />
              <span className="text-sm font-medium">{businessInfo.rating}</span>
              <span className="text-stone-400 text-sm">({businessInfo.totalReviews} ulasan)</span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Tempat Ngopi
            <span className="block text-amber-400">Santai di Majalengka</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-stone-300 mb-8 leading-relaxed max-w-2xl">
            Nikmati suasana outdoor yang nyaman dengan secangkir kopi hangat.
            Harga mulai dari <span className="text-amber-400 font-semibold">{businessInfo.priceRange}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <a 
              href={`https://wa.me/${businessInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                size="lg" 
                className="bg-amber-600 hover:bg-amber-500 text-white h-12 px-8 text-base shadow-lg shadow-amber-900/30 transition-all hover:shadow-amber-900/50 hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5 mr-2" />
                Hubungi Kami
              </Button>
            </a>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button 
                size="lg" 
                variant="outline" 
                className="border-stone-600 text-stone-200 hover:bg-stone-800 hover:text-white h-12 px-8 text-base transition-all hover:-translate-y-0.5"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Lihat Lokasi
              </Button>
            </a>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-4 border border-stone-700/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-700/30 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-stone-400 text-xs">Jam Buka</p>
                  <p className="text-white font-medium">{businessInfo.operatingHours.hours}</p>
                </div>
              </div>
            </div>
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-4 border border-stone-700/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-700/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-stone-400 text-xs">Lokasi</p>
                  <p className="text-white font-medium">Cipinang, Rajagaluh</p>
                </div>
              </div>
            </div>
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-4 border border-stone-700/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-700/30 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-stone-400 text-xs">WhatsApp</p>
                  <p className="text-white font-medium">{businessInfo.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToMenu}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-400 hover:text-amber-400 transition-colors animate-bounce"
        aria-label="Scroll ke bawah"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default HeroSection;
