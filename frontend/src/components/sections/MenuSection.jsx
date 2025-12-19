import React, { useState } from 'react';
import { Coffee, GlassWater, Cookie } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { menuItems } from '../../data/mock';

const MenuSection = () => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const categories = [
    { id: 'kopi', label: 'Kopi', icon: Coffee, items: menuItems.kopi },
    { id: 'minuman', label: 'Minuman', icon: GlassWater, items: menuItems.minuman },
    { id: 'snack', label: 'Snack', icon: Cookie, items: menuItems.snack }
  ];

  return (
    <section id="menu" className="py-20 lg:py-28 bg-stone-900">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-amber-500 font-medium text-sm tracking-wider uppercase mb-3 block">
            Menu Kami
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Pilihan Menu Favorit
          </h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            Nikmati berbagai pilihan kopi, minuman segar, dan camilan dengan harga terjangkau
          </p>
        </div>

        {/* Menu Tabs */}
        <Tabs defaultValue="kopi" className="w-full">
          <TabsList className="flex justify-center gap-2 bg-transparent mb-10">
            {categories.map((cat) => (
              <TabsTrigger
                key={cat.id}
                value={cat.id}
                className="data-[state=active]:bg-amber-700 data-[state=active]:text-white bg-stone-800 text-stone-300 hover:bg-stone-700 px-6 py-3 rounded-full transition-all"
              >
                <cat.icon className="w-4 h-4 mr-2" />
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.items.map((item) => (
                  <Card 
                    key={item.id}
                    className="bg-stone-800/50 border-stone-700 hover:border-amber-700/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-900/20 group"
                  >
                    <CardContent className="p-5">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-amber-300 transition-colors">
                            {item.name}
                          </h3>
                          <p className="text-stone-400 text-sm">
                            {item.description}
                          </p>
                        </div>
                        <Badge className="bg-amber-700/30 text-amber-300 border-amber-700/50 hover:bg-amber-700/40 text-sm font-semibold whitespace-nowrap">
                          {formatPrice(item.price)}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Price Note */}
        <div className="text-center mt-10">
          <p className="text-stone-500 text-sm">
            * Harga dapat berubah sewaktu-waktu tanpa pemberitahuan terlebih dahulu
          </p>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
