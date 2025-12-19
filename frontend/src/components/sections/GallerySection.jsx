import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog';
import { galleryImages } from '../../data/mock';

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="galeri" className="py-20 lg:py-28 bg-stone-100">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-amber-700 font-medium text-sm tracking-wider uppercase mb-3 block">
            Galeri
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-4">
            Suasana Lux Warkop
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Intip suasana nyaman dan santai di kedai kopi kami
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {galleryImages.map((image, index) => (
            <Dialog key={image.id}>
              <DialogTrigger asChild>
                <button 
                  className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                    index === 0 ? 'col-span-2 row-span-2' : ''
                  }`}
                  onClick={() => setSelectedImage(image)}
                >
                  <img 
                    src={image.url}
                    alt={image.alt}
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                      index === 0 ? 'h-[300px] md:h-[400px] lg:h-[500px]' : 'h-[150px] md:h-[200px] lg:h-[240px]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/50 transition-all duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-amber-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-50 group-hover:scale-100">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-stone-900 border-stone-700 p-2">
                <img 
                  src={image.url.replace('w=600&h=400', 'w=1200&h=800')}
                  alt={image.alt}
                  className="w-full h-auto rounded-lg"
                />
                <p className="text-stone-300 text-center py-2">{image.alt}</p>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
