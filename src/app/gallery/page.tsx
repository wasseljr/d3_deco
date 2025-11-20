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
  '/images/post1.png', '/images/post2.png', '/images/post3.png', '/images/post4.png', '/images/post5.png',
  '/images/post6.png', '/images/post7.png', '/images/post8.png', '/images/post9.png', '/images/post10.png',
  '/images/post11.png', '/images/post12.png', '/images/post13.png', '/images/post14.png', '/images/post15.png',
  '/images/post16.png', '/images/post17.png', '/images/post18.png', '/images/post19.png', '/images/post20.png',
  '/images/post21.png', '/images/post22.png', '/images/post23.png', '/images/post24.png',
];

const projectDetails = [
  { title: 'Post 1', description: 'Une installation moderne mettant en avant la précision et une structure visuelle épurée.' },
  { title: 'Post 2', description: 'Une composition raffinée alliant fonctionnalité et design contemporain élégant.' },
  { title: 'Post 3', description: 'Une finition de haute qualité mettant en valeur l’équilibre des proportions et le souci du détail.' },
  { title: 'Post 4', description: 'Une pièce élégante et soignée conçue pour rehausser l’esthétique globale de l’espace.' },
  { title: 'Post 5', description: 'Une réalisation audacieuse utilisant des matériaux soigneusement sélectionnés pour durabilité et style.' },
  { title: 'Post 6', description: 'Une construction moderne épurée avec des lignes fluides et une géométrie nette.' },
  { title: 'Post 7', description: 'Une installation professionnelle conçue pour une durabilité et un rendu visuel optimaux.' },
  { title: 'Post 8', description: 'Une structure soigneusement conçue pour la stabilité et l’équilibre esthétique.' },
  { title: 'Post 9', description: 'Une pièce contemporaine se démarquant par un design minimaliste et fonctionnel.' },
  { title: 'Post 10', description: 'Un traitement de surface raffiné mettant en avant clarté et harmonie visuelle.' },
  { title: 'Post 11', description: 'Une construction robuste combinant précision structurelle et style moderne.' },
  { title: 'Post 12', description: 'Un projet élégamment exécuté mettant l’accent sur la qualité des matériaux et la composition.' },
  { title: 'Post 13', description: 'Une finition haut de gamme apportant une touche sophistiquée à l’environnement.' },
  { title: 'Post 14', description: 'Un agencement visuel épuré offrant un rendu professionnel haut de gamme.' },
  { title: 'Post 15', description: 'Un résultat soigné illustrant un savoir-faire expert et une précision remarquable.' },
  { title: 'Post 16', description: 'Une approche minimaliste mettant en valeur simplicité et finesse structurelle.' },
  { title: 'Post 17', description: 'Une pièce sur mesure conçue pour s’intégrer harmonieusement dans les espaces modernes.' },
  { title: 'Post 18', description: 'Une installation équilibrée démontrant cohérence et finition experte.' },
  { title: 'Post 19', description: 'Une construction durable et performante offrant des lignes propres et raffinées.' },
  { title: 'Post 20', description: 'Un design bien pensé alliant style et fonctionnalité efficace.' },
  { title: 'Post 21', description: 'Un agencement visuellement agréable mettant en avant proportion et esthétique moderne.' },
  { title: 'Post 22', description: 'Une réalisation contemporaine fabriquée avec précision pour harmoniser l’espace.' },
  { title: 'Post 23', description: 'Une configuration frappante combinant découpes nettes et surface parfaitement finie.' },
  { title: 'Post 24', description: 'Une structure assemblée avec expertise assurant performance et élégance.' },
];

export default function GalleryPage() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  const selected = selectedIdx !== null ? projectDetails[selectedIdx] : null;

  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto px-4 py-8">
        <section className="mb-10 px-4 md:px-28 text-center">
          <h1 className={`${monoton.className} text-4xl font-bold mb-4`}>
            Gallery
          </h1>
          <p className={`${baumans.className} text-lg text-gray-800`}>
            Découvrez une sélection soignée de nos réalisations en fabrication sur mesure et design moderne.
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

        {/* Button */}
        <div className="text-center mb-12 mt-4">
          <Button className="hover:cursor-pointer" onClick={() => setShowInfo(!showInfo)}>
            {showInfo ? 'Masquer les détails' : 'Voir nos services'}
          </Button>
        </div>


        {/* Full Info Section */}
        {showInfo && (
          <section className="bg-gray-900 rounded-lg shadow p-6 md:p-12 space-y-6 text-white">
            <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">🌟 Nos Services</h2>
            <p className="text-white/90">
              Nous sommes spécialisés dans la décoration, la fabrication et l’aménagement sur mesure, aussi bien à l’intérieur qu’à l’extérieur.
              Notre savoir-faire combine design moderne, matériaux de haute qualité et finition professionnelle pour donner vie à vos espaces et valoriser votre image.
            </p>

            <h3 className="text-xl font-semibold text-yellow-300">🧱 Matériaux de Qualité</h3>
            <p className="text-white/90">
              Nous travaillons avec une large gamme de matériaux adaptés à chaque besoin :
              Alucobond, aluminium, MDF, forex, PVC, bois, verre, et aquapanel.
              Chaque projet bénéficie d’un choix précis de matériaux pour assurer durabilité, esthétique et performance.
            </p>

            <h3 className="text-xl font-semibold text-yellow-300">🏢 Aménagement & Décoration</h3>
            <p className="text-white/90">
              Conception et installation de vitrines neuves, réalisation de panneaux publicitaires et enseignes duplicataires,
              fabrication de séparateurs d’espace, plafonds imprimés, bureaux, cuisines et dressings sur mesure,
              mise en place complète de l’électricité décorative et fonctionnelle.
            </p>

            <h3 className="text-xl font-semibold text-yellow-300">✨ Design & Signalétique</h3>
            <p className="text-white/90">
              Création de lettres découpées ou lumineuses, conception d’enseignes lumineuses et panneaux imprimés,
              impression 3D et grand format pour vos projets extérieurs et intérieurs,
              réalisation de panneaux Forex et Alucobond personnalisés.
            </p>

            <h3 className="text-xl font-semibold text-yellow-300">🎨 3D Design & Visualisation</h3>
            <p className="text-white/90">
              Avant chaque réalisation, nous proposons une modélisation 3D réaliste pour visualiser le rendu final — que ce soit pour une façade extérieure, un bureau, ou un espace commercial complet.
            </p>
          </section>
        )}
      </main>

      {/* Modal for Images */}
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
            className="relative w-full max-w-xl md:max-w-xl bg-background rounded-lg shadow-2xl overflow-hidden"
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

            <div className="relative w-full h-auto max-h-[95vh] aspect-[3/4] md:aspect-[9/16] overflow-hidden">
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
