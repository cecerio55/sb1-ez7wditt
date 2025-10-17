import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Feather, Calendar, User } from 'lucide-react';
import type { Puisi } from '../types';

export default function PuisiPage() {
  const [puisiList, setPuisiList] = useState<Puisi[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedPuisi, setSelectedPuisi] = useState<Puisi | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPuisi();
  }, []);

  async function fetchPuisi() {
    try {
      const { data, error } = await supabase
        .from('puisi')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPuisiList(data || []);
    } catch (error) {
      console.error('Error fetching puisi:', error);
    } finally {
      setLoading(false);
    }
  }

  const types = ['all', ...Array.from(new Set(puisiList.map(p => p.type)))];
  const filteredPuisi = selectedType === 'all'
    ? puisiList
    : puisiList.filter(p => p.type === selectedType);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat puisi...</p>
        </div>
      </div>
    );
  }

  if (selectedPuisi) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setSelectedPuisi(null)}
            className="mb-6 text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Kembali ke Daftar</span>
          </button>
          <article className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                {selectedPuisi.type}
              </span>
              <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
                {selectedPuisi.title}
              </h1>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>{selectedPuisi.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(selectedPuisi.created_at).toLocaleDateString('id-ID')}</span>
                </div>
              </div>
            </div>
            <div className="max-w-2xl mx-auto">
              {selectedPuisi.content.split('\n').map((line, index) => (
                <p key={index} className="text-lg text-gray-700 leading-relaxed mb-2 text-center italic">
                  {line}
                </p>
              ))}
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
            <Feather className="w-8 h-8 text-purple-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Koleksi Puisi
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ekspresi jiwa dalam bentuk kata-kata indah
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                selectedType === type
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-purple-50 hover:text-purple-600 shadow'
              }`}
            >
              {type === 'all' ? 'Semua' : type}
            </button>
          ))}
        </div>

        {filteredPuisi.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600">Belum ada puisi yang dipublikasikan.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPuisi.map((puisi) => (
              <article
                key={puisi.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                onClick={() => setSelectedPuisi(puisi)}
              >
                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium mb-3">
                  {puisi.type}
                </span>
                <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  {puisi.title}
                </h2>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <User className="w-3 h-3" />
                    <span>{puisi.author}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed italic">
                  {puisi.content.split('\n')[0]}
                </p>
                <div className="mt-3 text-purple-600 font-medium text-sm group-hover:translate-x-2 transition-transform inline-block">
                  Baca →
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
