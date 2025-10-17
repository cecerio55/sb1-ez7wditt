import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { BookOpen, Calendar, User } from 'lucide-react';
import type { Cerpen } from '../types';

export default function CerpenPage() {
  const [cerpenList, setCerpenList] = useState<Cerpen[]>([]);
  const [selectedCerpen, setSelectedCerpen] = useState<Cerpen | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCerpen();
  }, []);

  async function fetchCerpen() {
    try {
      const { data, error } = await supabase
        .from('cerpen')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCerpenList(data || []);
    } catch (error) {
      console.error('Error fetching cerpen:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat cerpen...</p>
        </div>
      </div>
    );
  }

  if (selectedCerpen) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setSelectedCerpen(null)}
            className="mb-6 text-emerald-600 hover:text-emerald-700 font-medium flex items-center space-x-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Kembali ke Daftar</span>
          </button>
          <article className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {selectedCerpen.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{selectedCerpen.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(selectedCerpen.created_at).toLocaleDateString('id-ID')}</span>
              </div>
            </div>
            <div className="prose prose-lg max-w-none">
              {selectedCerpen.content.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
            <BookOpen className="w-8 h-8 text-emerald-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Cerita Pendek
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Koleksi cerpen pilihan yang menggugah hati dan pikiran
          </p>
        </div>

        {cerpenList.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600">Belum ada cerpen yang dipublikasikan.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {cerpenList.map((cerpen) => (
              <article
                key={cerpen.id}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                onClick={() => setSelectedCerpen(cerpen)}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {cerpen.title}
                </h2>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{cerpen.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(cerpen.created_at).toLocaleDateString('id-ID')}</span>
                  </div>
                </div>
                <p className="text-gray-600 line-clamp-4 leading-relaxed">
                  {cerpen.content.substring(0, 200)}...
                </p>
                <div className="mt-4 text-emerald-600 font-medium group-hover:translate-x-2 transition-transform inline-block">
                  Baca Selengkapnya →
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
