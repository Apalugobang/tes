import React from 'react';
import { MapPin, Phone, Clock, Navigation, MessageCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { businessInfo } from '../../data/mock';

const ContactSection = () => {
  return (
    <section id="kontak" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-amber-700 font-medium text-sm tracking-wider uppercase mb-3 block">
            Kontak & Lokasi
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-4">
            Kunjungi Kami
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Datang langsung ke kedai kami atau hubungi via WhatsApp untuk reservasi
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-xl h-[300px] lg:h-[450px] bg-stone-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31696.12!2d108.23!3d-6.83!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f1e!2sRajagaluh%2C%20Majalengka%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Lux Warkop"
            />
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Address Card */}
            <Card className="border-stone-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-800 mb-2">Alamat</h3>
                    <address className="not-italic text-stone-600 leading-relaxed">
                      {businessInfo.address.street}<br />
                      {businessInfo.address.district}<br />
                      {businessInfo.address.regency}<br />
                      {businessInfo.address.province} {businessInfo.address.postalCode}
                    </address>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hours Card */}
            <Card className="border-stone-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-800 mb-2">Jam Operasional</h3>
                    <p className="text-stone-600">
                      {businessInfo.operatingHours.days}
                    </p>
                    <p className="text-amber-700 font-semibold text-lg">
                      {businessInfo.operatingHours.hours} WIB
                    </p>
                    <p className="text-stone-500 text-sm mt-1">
                      Buka setiap hari termasuk hari libur
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Phone Card */}
            <Card className="border-stone-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-800 mb-2">Telepon / WhatsApp</h3>
                    <p className="text-stone-600 text-lg">
                      {businessInfo.phone}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href={`https://wa.me/${businessInfo.whatsapp}?text=Halo,%20saya%20ingin%20bertanya%20tentang%20Lux%20Warkop`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button 
                  size="lg" 
                  className="w-full bg-green-600 hover:bg-green-500 text-white h-14 text-base shadow-lg shadow-green-900/20 transition-all hover:shadow-green-900/30 hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chat WhatsApp
                </Button>
              </a>
              <a 
                href="https://maps.google.com/maps?q=Rajagaluh+Majalengka" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button 
                  size="lg" 
                  variant="outline"
                  className="w-full border-stone-300 text-stone-700 hover:bg-stone-100 h-14 text-base transition-all hover:-translate-y-0.5"
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  Petunjuk Arah
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
