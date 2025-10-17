import { useState, useEffect } from 'react';
import { creators, blogPreviews } from '../data/mockData';
import { ChevronRight } from 'lucide-react';
import { ThreeDMarquee } from './ui/3d-marquee';

interface HomePageProps {
  onNavigate: (section: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [currentPreviewIndex, setCurrentPreviewIndex] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeIn(false);
      setTimeout(() => {
        setCurrentPreviewIndex((prev) => (prev + 1) % blogPreviews.length);
        setFadeIn(true);
      }, 500);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const currentPreview = blogPreviews[currentPreviewIndex];

  const contentCards = [
    { title: 'Senja di Ujung Jalan', category: 'Cerpen', excerpt: 'Matahari mulai terbenam di ufuk barat, meninggalkan goresan jingga yang memukau di langit sore...', link: 'cerpen' },
    { title: 'Rindu di Balik Awan', category: 'Puisi', excerpt: 'Di balik awan yang berarak, tersimpan rindu yang menggerak hati yang sunyi mencari jejak...', link: 'puisi' },
    { title: 'Pantun Nasihat', category: 'Pantun', excerpt: 'Pergi ke pasar membeli mangga, jangan lupa beli durian. Menuntut ilmu jangan setengah-setengah...', link: 'pantun' },
    { title: 'Guru dan Murid', category: 'Anekdot', excerpt: 'Suatu hari, seorang guru bertanya kepada muridnya tentang arti ironi...', link: 'anekdot' },
    { title: 'Kata Indah', category: 'Sinonim', excerpt: 'Sinonim: Cantik, Elok, Molek, Permai, Menawan. Antonim: Jelek, Buruk, Hodoh...', link: 'kata' },
    { title: 'Laskar Pelangi', category: 'Resensi', excerpt: 'Sebuah novel yang mengisahkan perjuangan sepuluh anak dari keluarga miskin di Belitung...', link: 'resensi' },
    { title: 'Hujan dan Kenangan', category: 'Cerpen', excerpt: 'Hujan turun membasahi kota. Aku menatap jendela kamar, melihat tetesan air memukul kaca...', link: 'cerpen' },
    { title: 'Malam Sunyi', category: 'Puisi', excerpt: 'Malam sunyi menyelimuti, bintang-bintang mengisi langit. Ku duduk sendiri di teras ini...', link: 'puisi' },
    { title: 'Pantun Jenaka', category: 'Pantun', excerpt: 'Jalan-jalan ke kota Bogor, membeli jambu di pasar. Kalau kamu suka mengobrol...', link: 'pantun' },
    { title: 'Andrea Hirata', category: 'Profil', excerpt: 'Novelis Indonesia yang lahir di Gantung, Belitung Timur. Dikenal luas melalui Laskar Pelangi...', link: 'profil' },
    { title: 'Pantai Sore', category: 'Puisi', excerpt: 'Ombak datang dan pergi, membawa cerita dari jauh. Pasir hangat di bawah kaki...', link: 'puisi' },
    { title: 'Chairil Anwar', category: 'Sastrawan', excerpt: 'Salah satu penyair terbesar Indonesia yang dikenal sebagai pelopor Angkatan 45...', link: 'profil' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50 relative overflow-hidden">
      {/* 3D Marquee Background */}
      <div className="fixed inset-0 opacity-40 pointer-events-none" style={{ zIndex: 1 }}>
        <ThreeDMarquee cards={contentCards} />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" style={{ zIndex: 2 }}>
        <section className="text-center mb-20 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight drop-shadow-sm">
            Menyelami Bahasa,
            <br />
            <span className="text-red-600">Menyelami Pikiran</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-4 font-light italic drop-shadow-sm">
            "Kita tidak pernah bicara Bahasa Indonesia,
          </p>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 font-light italic drop-shadow-sm">
            kita hanya menirunya."
          </p>
          <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <p className="text-lg text-gray-600 leading-relaxed">
              Bahasa Indonesia tidak perlu diperluas, tetapi dipahami lebih dalam.
              Mari menyelami keindahan dan kekayaan bahasa kita melalui karya sastra,
              puisi, dan eksplorasi makna yang tersembunyi di balik setiap kata.
            </p>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center drop-shadow-sm">
            Tim Pencipta
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {creators.map((creator, index) => (
              <div
                key={creator.id}
                className="text-center group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative mb-4 mx-auto w-32 h-32 rounded-full bg-gradient-to-br from-red-400 to-rose-500 flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110">
                  <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center">
                    <span className="text-4xl font-bold text-red-600">
                      {creator.name.charAt(0)}
                    </span>
                  </div>
                  <div className="absolute inset-0 rounded-full bg-red-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-red-600 transition-colors">
                  {creator.name}
                </h3>
                <p className="text-sm text-gray-600">{creator.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="bg-white/85 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900">
                Sorotan Konten
              </h2>
              <div className="flex space-x-2">
                {blogPreviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setFadeIn(false);
                      setTimeout(() => {
                        setCurrentPreviewIndex(index);
                        setFadeIn(true);
                      }, 300);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentPreviewIndex
                        ? 'bg-red-600 w-8'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div
              className={`transition-opacity duration-500 ${
                fadeIn ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="inline-block px-4 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium mb-4">
                {currentPreview.category}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {currentPreview.title}
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                {currentPreview.excerpt}
              </p>
              <button
                onClick={() => onNavigate('cerpen')}
                className="inline-flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium group"
              >
                <span>Jelajahi Lebih Lanjut</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          <button
            onClick={() => onNavigate('cerpen')}
            className="bg-white/85 backdrop-blur-sm rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-left group"
          >
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors">
              <span className="text-2xl group-hover:scale-110 transition-transform">📖</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
              Cerpen & Sastra
            </h3>
            <p className="text-gray-600">
              Nikmati cerita pendek dan karya sastra pilihan
            </p>
          </button>

          <button
            onClick={() => onNavigate('puisi')}
            className="bg-white/85 backdrop-blur-sm rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-left group"
          >
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-600 transition-colors">
              <span className="text-2xl group-hover:scale-110 transition-transform">✍️</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
              Puisi & Pantun
            </h3>
            <p className="text-gray-600">
              Eksplorasi keindahan kata dalam berbagai bentuk
            </p>
          </button>

          <button
            onClick={() => onNavigate('kata')}
            className="bg-white/85 backdrop-blur-sm rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-left group"
          >
            <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-rose-600 transition-colors">
              <span className="text-2xl group-hover:scale-110 transition-transform">📚</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors">
              Kamus & Linguistik
            </h3>
            <p className="text-gray-600">
              Pelajari sinonim, antonim, dan kekayaan bahasa
            </p>
          </button>
        </section>
      </div>
    </div>
  );
}
