import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { BookText, Search } from 'lucide-react';
import type { KataKata } from '../types';

export default function KataPage() {
  const [kataList, setKataList] = useState<KataKata[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchKata();
  }, []);

  async function fetchKata() {
    try {
      const { data, error } = await supabase
        .from('kata_kata')
        .select('*')
        .order('word', { ascending: true });

      if (error) throw error;
      setKataList(data || []);
    } catch (error) {
      console.error('Error fetching kata:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredKata = kataList.filter(kata =>
    kata.word.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat kamus...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
            <BookText className="w-8 h-8 text-teal-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Sinonim & Antonim
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Kekayaan bahasa dalam persamaan dan perbedaan makna
          </p>

          <div className="max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari kata..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {filteredKata.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600">
              {searchTerm ? 'Kata tidak ditemukan.' : 'Belum ada kata yang dipublikasikan.'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredKata.map((kata) => (
              <article
                key={kata.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-teal-500">
                  {kata.word}
                </h2>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-teal-700 uppercase tracking-wide mb-3 flex items-center">
                    <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                    Sinonim
                  </h3>
                  {kata.synonyms.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {kata.synonyms.map((syn, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm"
                        >
                          {syn}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm italic">Tidak ada sinonim</p>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-rose-700 uppercase tracking-wide mb-3 flex items-center">
                    <span className="w-2 h-2 bg-rose-500 rounded-full mr-2"></span>
                    Antonim
                  </h3>
                  {kata.antonyms.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {kata.antonyms.map((ant, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-sm"
                        >
                          {ant}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm italic">Tidak ada antonim</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
