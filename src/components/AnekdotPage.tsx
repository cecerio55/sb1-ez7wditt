import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Smile, Calendar } from 'lucide-react';
import type { Anekdot } from '../types';

export default function AnekdotPage() {
  const [anekdotList, setAnekdotList] = useState<Anekdot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnekdot();
  }, []);

  async function fetchAnekdot() {
    try {
      const { data, error } = await supabase
        .from('anekdot')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAnekdotList(data || []);
    } catch (error) {
      console.error('Error fetching anekdot:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat anekdot...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <Smile className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Anekdot
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Cerita lucu dan menghibur dengan makna tersirat
          </p>
        </div>

        {anekdotList.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600">Belum ada anekdot yang dipublikasikan.</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8">
            {anekdotList.map((anekdot) => (
              <article
                key={anekdot.id}
                className="bg-white rounded-xl shadow-lg p-8 md:p-12 hover:shadow-2xl transition-all duration-300"
              >
                <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                  {anekdot.theme}
                </span>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
                  {anekdot.title}
                </h2>
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-200">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(anekdot.created_at).toLocaleDateString('id-ID')}</span>
                </div>
                <div className="prose prose-lg max-w-none">
                  {anekdot.content.split('\n').map((paragraph, index) => (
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
