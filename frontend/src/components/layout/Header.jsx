import React, { useState } from 'react';
import { Menu, X, Coffee, Phone, MapPin } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#beranda', label: 'Beranda' },
    { href: '#tentang', label: 'Tentang' },
    { href: '#menu', label: 'Menu' },
    { href: '#galeri', label: 'Galeri' },
    { href: '#kontak', label: 'Kontak' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-stone-900/95 backdrop-blur-md border-b border-stone-800">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a 
            href="#beranda" 
            onClick={(e) => { e.preventDefault(); scrollToSection('#beranda'); }}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-amber-700 flex items-center justify-center transition-transform group-hover:scale-105">
              <Coffee className="w-5 h-5 lg:w-6 lg:h-6 text-amber-100" />
            </div>
            <span className="font-serif text-xl lg:text-2xl font-bold text-amber-100 tracking-wide">
              Lux Warkop
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                className="text-stone-300 hover:text-amber-400 transition-colors duration-200 text-sm font-medium tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+6283106936805">
              <Button 
                variant="ghost" 
                size="sm"
                className="text-stone-300 hover:text-amber-400 hover:bg-stone-800"
              >
                <Phone className="w-4 h-4 mr-2" />
                Hubungi
              </Button>
            </a>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button 
                size="sm"
                className="bg-amber-700 hover:bg-amber-600 text-amber-50"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Lokasi
              </Button>
            </a>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-stone-300 hover:text-amber-400">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-stone-900 border-stone-800 w-[280px]">
              <div className="flex flex-col gap-6 mt-8">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-stone-200 hover:text-amber-400 transition-colors text-lg font-medium"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="border-t border-stone-800 pt-6 mt-4 flex flex-col gap-3">
                  <a href="tel:+6283106936805">
                    <Button className="w-full bg-stone-800 hover:bg-stone-700 text-stone-200">
                      <Phone className="w-4 h-4 mr-2" />
                      Hubungi Kami
                    </Button>
                  </a>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-amber-700 hover:bg-amber-600 text-amber-50">
                      <MapPin className="w-4 h-4 mr-2" />
                      Lihat Lokasi
                    </Button>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
