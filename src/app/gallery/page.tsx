// app/gallery/page.tsx
'use client';

import Footer from '@/components/footer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Monoton, Baumans } from 'next/font/google';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const monoton = Monoton({ subsets: ['latin'], weight: '400' });
const baumans = Baumans({ subsets: ['latin'], weight: '400' });

const allImages = [
  '/images/post1.png',
  '/images/post2.png',
  '/images/post3.png',
  '/images/post4.png',
  '/images/post5.png',
];

const projectDetails = [
  { title: 'Post 1', description: 'A stunning visual that captures the essence of our first milestone project.' },
  { title: 'Post 2', description: 'Innovative design meets functional excellence in this showcase piece.' },
  { title: 'Post 3', description: 'Precision craftsmanship and bold aesthetics come together beautifully.' },
  { title: 'Post 4', description: 'A client-favorite that highlights our attention to detail and creativity.' },
  { title: 'Post 5', description: 'The final touch – a project that exceeded expectations on every level.' },
];

export default function GalleryPage() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const selected = selectedIdx !== null ? projectDetails[selectedIdx] : null;

  return (
    <div className="min-h-screen bg-background">
      {/* === NO HEADER – START FROM TOP === */}
      <main className="container mx-auto px-4 py-8">
        <section className="mb-10 px-4 md:px-28 text-center">
          <h1 className={`${monoton.className} text-4xl font-bold mb-4`}>
            Gallery
          </h1>
          <p className={`${baumans.className} text-lg text-muted-foreground`}>
            Our Services : We specialize in custom decoration, manufacturing, and design,
            both indoors and outdoors. Our expertise combines modern design,
            high-quality materials, and professional finishing to bring your spaces to
            life and enhance your brand image.
          </p>
        </section>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {allImages.map((src, idx) => (
            <SwiperSlide key={idx}>
              <div
                className="cursor-pointer overflow-hidden rounded-xl shadow-lg"
                onClick={() => setSelectedIdx(idx)}
              >
                <Image
                  src={src}
                  alt={`Gallery image ${idx + 1}`}
                  width={1200}
                  height={900}
                  className="w-full object-cover h-64 sm:h-72 lg:h-96 xl:h-[28rem] transition-transform duration-300 hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </main>

      {/* === MODAL (kept from before) === */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedIdx(null)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className="relative w-full max-w-4xl bg-background rounded-lg shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3 z-10 text-white hover:bg-white/20"
              onClick={() => setSelectedIdx(null)}
            >
              X
            </Button>

            <div className="relative w-full h-screen md:h-auto md:aspect-[3/4] overflow-hidden">
              <Image
                src={allImages[selectedIdx!]}
                alt={selected.title}
                fill
                className="object-cover transition-filter duration-300"
                id="modal-image"
                priority
              />

              <div
                className="group absolute inset-x-0 bottom-0 p-6 md:p-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent text-white cursor-pointer"
                onMouseEnter={() => {
                  document.getElementById('modal-image')?.classList.add('blur-sm');
                }}
                onMouseLeave={() => {
                  document.getElementById('modal-image')?.classList.remove('blur-sm');
                }}
              >
                <h2 className="text-2xl md:text-4xl font-bold mb-2 transition-all duration-300 group-hover:text-yellow-400 group-hover:scale-105">
                  {selected.title}
                </h2>
                <p className="text-sm md:text-lg max-w-2xl text-white/90 transition-all duration-300 group-hover:text-yellow-300 group-hover:scale-105">
                  {selected.description}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      <Footer />
    </div>
  );
}