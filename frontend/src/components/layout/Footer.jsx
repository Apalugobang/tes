import React from 'react';
import { Coffee, MapPin, Clock, Phone, Instagram, Facebook } from 'lucide-react';
import { businessInfo } from '../../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 text-stone-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-700 flex items-center justify-center">
                <Coffee className="w-5 h-5 text-amber-100" />
              </div>
              <span className="font-serif text-xl font-bold text-amber-100">
                Lux Warkop
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-4">
              Tempat ngopi santai dengan suasana outdoor yang nyaman. Nikmati kopi dan kebersamaan di Majalengka.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-amber-700 flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-amber-700 flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Jam Operasional */}
          <div>
            <h3 className="text-amber-100 font-semibold mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600" />
              Jam Operasional
            </h3>
            <div className="space-y-2 text-sm">
              <p className="text-stone-400">Senin - Minggu</p>
              <p className="text-amber-400 font-medium">10.00 - 00.00 WIB</p>
              <p className="text-stone-500 text-xs mt-3">Buka setiap hari, termasuk hari libur</p>
            </div>
          </div>

          {/* Alamat */}
          <div>
            <h3 className="text-amber-100 font-semibold mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-600" />
              Alamat
            </h3>
            <address className="text-sm not-italic space-y-1 text-stone-400">
              <p>{businessInfo.address.street}</p>
              <p>{businessInfo.address.district}</p>
              <p>{businessInfo.address.regency}</p>
              <p>{businessInfo.address.province} {businessInfo.address.postalCode}</p>
            </address>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="text-amber-100 font-semibold mb-4 flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-600" />
              Kontak
            </h3>
            <div className="space-y-3">
              <a 
                href={`tel:+${businessInfo.whatsapp}`}
                className="block text-sm text-stone-400 hover:text-amber-400 transition-colors"
              >
                {businessInfo.phone}
              </a>
              <a 
                href={`https://wa.me/${businessInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm bg-green-700/20 text-green-400 px-3 py-2 rounded-lg hover:bg-green-700/30 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-stone-500">
            <p>© {currentYear} Lux Warkop. All rights reserved.</p>
            <p>Kedai Kopi Santai di Majalengka</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
