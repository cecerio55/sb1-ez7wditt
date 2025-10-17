import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Sparkles } from 'lucide-react';
import type { Pantun } from '../types';

export default function PantunPage() {
  const [pantunList, setPantunList] = useState<Pantun[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPantun();
  }, []);

  async function fetchPantun() {
    try {
      const { data, error } = await supabase
        .from('pantun')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPantunList(data || []);
    } catch (error) {
      console.error('Error fetching pantun:', error);
    } finally {
      setLoading(false);
    }
  }

  const types = ['all', ...Array.from(new Set(pantunList.map(p => p.type)))];
  const filteredPantun = selectedType === 'all'
    ? pantunList
    : pantunList.filter(p => p.type === selectedType);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat pantun...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-amber-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pantun Nusantara
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Warisan budaya dalam bait-bait bermakna
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                selectedType === type
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600 shadow'
              }`}
            >
              {type === 'all' ? 'Semua' : type}
            </button>
          ))}
        </div>

        {filteredPantun.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600">Belum ada pantun yang dipublikasikan.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPantun.map((pantun) => (
              <article
                key={pantun.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group border-l-4 border-amber-500"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                    {pantun.title}
                  </h2>
                  <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                    {pantun.type}
                  </span>
                </div>
                <div className="space-y-2">
                  {pantun.content.split('\n').map((line, index) => (
                    <p key={index} className="text-gray-700 leading-relaxed">
                      {line}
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
