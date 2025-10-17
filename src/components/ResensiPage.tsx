import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { BookMarked, Star } from 'lucide-react';
import type { Resensi } from '../types';

export default function ResensiPage() {
  const [resensiList, setResensiList] = useState<Resensi[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResensi();
  }, []);

  async function fetchResensi() {
    try {
      const { data, error } = await supabase
        .from('resensi')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setResensiList(data || []);
    } catch (error) {
      console.error('Error fetching resensi:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rose-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat resensi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4">
            <BookMarked className="w-8 h-8 text-rose-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Resensi Novel
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ulasan dan kajian mendalam karya sastra terpilih
          </p>
        </div>

        {resensiList.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600">Belum ada resensi yang dipublikasikan.</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8">
            {resensiList.map((resensi) => (
              <article
                key={resensi.id}
                className="bg-white rounded-xl shadow-lg p-8 md:p-12 hover:shadow-2xl transition-all duration-300"
              >
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-gray-900 mb-3 leading-tight">
                    {resensi.novel_title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                    <span className="font-medium">Penulis: {resensi.author}</span>
                    <span>•</span>
                    <span>{resensi.publisher}</span>
                    <span>•</span>
                    <span>{resensi.year}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < resensi.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-gray-600">
                      ({resensi.rating}/5)
                    </span>
                  </div>
                </div>
                <div className="prose prose-lg max-w-none">
                  {resensi.review.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
