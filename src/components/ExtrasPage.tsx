import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { MessageSquare, Newspaper, Lightbulb, Grid, Image as ImageIcon, PuzzleIcon } from 'lucide-react';
import type { Interview } from '../types';

export default function ExtrasPage() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [selectedInterview, setSelectedInterview] = useState<Interview | null>(null);
  const [activeSection, setActiveSection] = useState<'menu' | 'interview' | 'tips' | 'cartoon' | 'crossword' | 'poster'>('menu');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInterviews();
  }, []);

  async function fetchInterviews() {
    try {
      const { data, error } = await supabase
        .from('interviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setInterviews(data || []);
    } catch (error) {
      console.error('Error fetching interviews:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-violet-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat konten...</p>
        </div>
      </div>
    );
  }

  if (selectedInterview) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => {
              setSelectedInterview(null);
              setActiveSection('interview');
            }}
            className="mb-6 text-violet-600 hover:text-violet-700 font-medium flex items-center space-x-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Kembali ke Daftar Wawancara</span>
          </button>
          <article className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <span className="inline-block px-4 py-1 bg-violet-100 text-violet-700 rounded-full text-sm font-medium mb-4">
              {selectedInterview.theme}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              {selectedInterview.title}
            </h1>
            <div className="bg-gray-50 rounded-lg p-4 mb-8">
              <p className="text-gray-900 font-semibold">{selectedInterview.interviewee}</p>
              <p className="text-gray-600">{selectedInterview.position}</p>
              <p className="text-sm text-gray-500 mt-2">Tanggal: {selectedInterview.date}</p>
            </div>
            <div className="prose prose-lg max-w-none">
              {selectedInterview.content.split('\n\n').map((section, index) => (
                <div key={index} className="mb-4">
                  {section.split('\n').map((line, lineIndex) => (
                    <p key={lineIndex} className="text-gray-700 leading-relaxed mb-2">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    );
  }

  if (activeSection === 'interview') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setActiveSection('menu')}
            className="mb-8 text-violet-600 hover:text-violet-700 font-medium flex items-center space-x-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Kembali ke Menu</span>
          </button>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-100 rounded-full mb-4">
              <MessageSquare className="w-8 h-8 text-violet-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Wawancara Eksklusif
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tema: Anak Muda dalam Kemerdekaan
            </p>
          </div>

          {interviews.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600">Belum ada wawancara yang dipublikasikan.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {interviews.map((interview) => (
                <article
                  key={interview.id}
                  className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                  onClick={() => setSelectedInterview(interview)}
                >
                  <span className="inline-block px-4 py-1 bg-violet-100 text-violet-700 rounded-full text-sm font-medium mb-4">
                    {interview.theme}
                  </span>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-violet-600 transition-colors">
                    {interview.title}
                  </h2>
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="text-gray-900 font-semibold">{interview.interviewee}</p>
                    <p className="text-gray-600 text-sm">{interview.position}</p>
                    <p className="text-xs text-gray-500 mt-1">Tanggal: {interview.date}</p>
                  </div>
                  <div className="text-violet-600 font-medium group-hover:translate-x-2 transition-transform inline-block">
                    Baca Wawancara →
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeSection === 'tips') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setActiveSection('menu')}
            className="mb-8 text-violet-600 hover:text-violet-700 font-medium flex items-center space-x-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Kembali ke Menu</span>
          </button>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
              <Lightbulb className="w-8 h-8 text-amber-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Tips Bahasa Indonesia
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Panduan praktis untuk meningkatkan kemampuan berbahasa
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {tipsList.map((tip, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-amber-600">{index + 1}</span>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{tip.title}</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">{tip.description}</p>
                    {tip.examples && (
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Contoh:</p>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {tip.examples.map((example, i) => (
                            <li key={i}>• {example}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'cartoon') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setActiveSection('menu')}
            className="mb-8 text-violet-600 hover:text-violet-700 font-medium flex items-center space-x-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Kembali ke Menu</span>
          </button>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
              <ImageIcon className="w-8 h-8 text-pink-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Kartun Jenaka
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Humor dalam penggunaan Bahasa Indonesia
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg p-12 mb-6">
                <p className="text-6xl mb-4">🎨</p>
                <p className="text-gray-600 italic">
                  Ilustrasi kartun akan ditambahkan di sini
                </p>
              </div>
              <div className="space-y-6">
                {cartoonCaptions.map((caption, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6 text-left">
                    <p className="text-lg font-semibold text-gray-900 mb-2">{caption.title}</p>
                    <p className="text-gray-700 italic">{caption.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'crossword') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setActiveSection('menu')}
            className="mb-8 text-violet-600 hover:text-violet-700 font-medium flex items-center space-x-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Kembali ke Menu</span>
          </button>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 rounded-full mb-4">
              <PuzzleIcon className="w-8 h-8 text-cyan-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Teka-Teki Silang
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Asah kemampuan bahasa dengan permainan kata
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Petunjuk</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Mendatar</h3>
                  <ol className="space-y-2 text-gray-700">
                    {crosswordClues.across.map((clue, index) => (
                      <li key={index}>
                        <span className="font-medium">{clue.number}.</span> {clue.clue}
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Menurun</h3>
                  <ol className="space-y-2 text-gray-700">
                    {crosswordClues.down.map((clue, index) => (
                      <li key={index}>
                        <span className="font-medium">{clue.number}.</span> {clue.clue}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
            <div className="bg-cyan-50 rounded-lg p-8 text-center">
              <p className="text-gray-600 italic">
                Grid teka-teki silang interaktif akan tersedia segera
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'poster') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setActiveSection('menu')}
            className="mb-8 text-violet-600 hover:text-violet-700 font-medium flex items-center space-x-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Kembali ke Menu</span>
          </button>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
              <Newspaper className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Poster Bahasa Indonesia
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kampanye penggunaan Bahasa Indonesia di sekolah
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {posterThemes.map((theme, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className={`h-64 ${theme.bgColor} flex items-center justify-center p-8`}>
                  <div className="text-center">
                    <p className="text-5xl mb-4">{theme.icon}</p>
                    <h3 className="text-2xl font-bold text-white mb-2">{theme.title}</h3>
                    <p className="text-white text-lg italic">"{theme.tagline}"</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 leading-relaxed">{theme.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-100 rounded-full mb-4">
            <Grid className="w-8 h-8 text-violet-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Konten Lainnya
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Jelajahi berbagai konten menarik tentang Bahasa Indonesia
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <button
            onClick={() => setActiveSection('interview')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-left group"
          >
            <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-violet-600 transition-colors">
              <MessageSquare className="w-6 h-6 text-violet-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-violet-600 transition-colors">
              Wawancara
            </h3>
            <p className="text-gray-600">
              Tema: Anak muda dalam kemerdekaan
            </p>
          </button>

          <button
            onClick={() => setActiveSection('tips')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-left group"
          >
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-600 transition-colors">
              <Lightbulb className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
              Tips Bahasa Indonesia
            </h3>
            <p className="text-gray-600">
              Panduan praktis berbahasa
            </p>
          </button>

          <button
            onClick={() => setActiveSection('cartoon')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-left group"
          >
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-pink-600 transition-colors">
              <ImageIcon className="w-6 h-6 text-pink-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors">
              Kartun Jenaka
            </h3>
            <p className="text-gray-600">
              Humor dalam Bahasa Indonesia
            </p>
          </button>

          <button
            onClick={() => setActiveSection('crossword')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-left group"
          >
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-600 transition-colors">
              <PuzzleIcon className="w-6 h-6 text-cyan-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-cyan-600 transition-colors">
              Teka-Teki Silang
            </h3>
            <p className="text-gray-600">
              Permainan kata interaktif
            </p>
          </button>

          <button
            onClick={() => setActiveSection('poster')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-left group"
          >
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
              <Newspaper className="w-6 h-6 text-emerald-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
              Poster Kampanye
            </h3>
            <p className="text-gray-600">
              Penggunaan bahasa di sekolah
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

const tipsList = [
  {
    title: 'Gunakan Kalimat Efektif',
    description: 'Kalimat efektif adalah kalimat yang dapat menyampaikan gagasan dengan tepat, jelas, dan mudah dipahami.',
    examples: [
      'Hindari: "Mengenai masalah itu, saya kurang setuju"',
      'Gunakan: "Saya kurang setuju dengan masalah itu"'
    ]
  },
  {
    title: 'Perhatikan EYD',
    description: 'Ejaan Yang Disempurnakan membantu kita menulis dengan benar dan konsisten.',
    examples: [
      'Imbuhan: meN-, peN-, di-, ke-an',
      'Kata depan: di, ke, dari (terpisah dari kata berikutnya)'
    ]
  },
  {
    title: 'Gunakan Kata Baku',
    description: 'Kata baku adalah kata yang sesuai dengan kaidah bahasa Indonesia yang baik dan benar.',
    examples: [
      'Aktivitas (bukan aktifitas)',
      'Praktik (bukan praktek)',
      'Analisis (bukan analisa)'
    ]
  },
  {
    title: 'Hindari Kata Mubazir',
    description: 'Kata mubazir adalah kata yang tidak perlu atau berlebihan dalam kalimat.',
    examples: [
      'Hindari: "Sejak dari dulu"',
      'Gunakan: "Sejak dulu" atau "Dari dulu"'
    ]
  },
  {
    title: 'Perkaya Kosakata',
    description: 'Pelajari sinonim dan antonim untuk memperkaya pilihan kata dalam menulis dan berbicara.',
    examples: [
      'Indah: cantik, elok, molek, permai',
      'Cerdas: pintar, pandai, genius, cemerlang'
    ]
  },
  {
    title: 'Perhatikan Struktur Kalimat',
    description: 'Kalimat yang baik memiliki struktur Subjek-Predikat-Objek-Keterangan yang jelas.',
    examples: [
      'S: Adik | P: membaca | O: buku | K: di perpustakaan'
    ]
  }
];

const cartoonCaptions = [
  {
    title: 'Dialog Lucu di Kelas',
    text: 'Guru: "Siapa yang bisa membuat kalimat dengan kata \'keripik\'?" \nMurid: "Keripik saya di tas, Bu!"'
  },
  {
    title: 'Kesalahan Umum',
    text: 'Teman: "Aku mau pergi ke rumahmu." \nKamu: "Maksudnya \'ke rumahmu\' atau \'kerumahmu\'?" \nTeman: "Beda ya?"'
  },
  {
    title: 'Main Kata',
    text: 'Kenapa buku bahasa Indonesia tidak pernah kesepian? Karena selalu punya banyak "kata"!'
  }
];

const crosswordClues = {
  across: [
    { number: 1, clue: 'Sinonim dari "indah"' },
    { number: 3, clue: 'Bentuk puisi dengan 4 baris' },
    { number: 5, clue: 'Karya sastra berbentuk prosa pendek' },
    { number: 7, clue: 'Kata yang berlawanan makna' }
  ],
  down: [
    { number: 2, clue: 'Kata yang sama atau mirip makna' },
    { number: 4, clue: 'Cerita lucu dengan makna tersirat' },
    { number: 6, clue: 'Ulasan atau tinjauan buku' },
    { number: 8, clue: 'Orang yang menulis karya sastra' }
  ]
};

const posterThemes = [
  {
    icon: '🇮🇩',
    title: 'Bangga Berbahasa Indonesia',
    tagline: 'Bahasa Persatuan, Jati Diri Bangsa',
    description: 'Mari gunakan Bahasa Indonesia dengan baik dan benar sebagai wujud cinta tanah air.',
    bgColor: 'bg-gradient-to-br from-red-500 to-red-700'
  },
  {
    icon: '✍️',
    title: 'Ejaan yang Benar',
    tagline: 'Tulis dengan Tepat, Pahami dengan Benar',
    description: 'Perhatikan EYD dalam setiap tulisan untuk komunikasi yang efektif.',
    bgColor: 'bg-gradient-to-br from-blue-500 to-blue-700'
  },
  {
    icon: '💬',
    title: 'Berbicara Santun',
    tagline: 'Kata yang Baik, Hati yang Damai',
    description: 'Gunakan bahasa yang sopan dan santun dalam berinteraksi sehari-hari.',
    bgColor: 'bg-gradient-to-br from-emerald-500 to-emerald-700'
  },
  {
    icon: '📚',
    title: 'Gemar Membaca',
    tagline: 'Membaca Membuka Dunia',
    description: 'Tingkatkan literasi dengan membaca karya sastra Indonesia.',
    bgColor: 'bg-gradient-to-br from-purple-500 to-purple-700'
  }
];
