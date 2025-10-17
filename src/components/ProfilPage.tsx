import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { User, Award, BookOpen } from 'lucide-react';
import type { Pengarang, Sastrawan } from '../types';

export default function ProfilPage() {
  const [pengarangList, setPengarangList] = useState<Pengarang[]>([]);
  const [sastrawanList, setSastrawanList] = useState<Sastrawan[]>([]);
  const [activeTab, setActiveTab] = useState<'pengarang' | 'sastrawan'>('pengarang');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [pengarangResult, sastrawanResult] = await Promise.all([
        supabase.from('pengarang').select('*').order('created_at', { ascending: false }),
        supabase.from('sastrawan').select('*').order('created_at', { ascending: false })
      ]);

      if (pengarangResult.error) throw pengarangResult.error;
      if (sastrawanResult.error) throw sastrawanResult.error;

      setPengarangList(pengarangResult.data || []);
      setSastrawanList(sastrawanResult.data || []);
    } catch (error) {
      console.error('Error fetching profiles:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat profil...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-zinc-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4">
            <User className="w-8 h-8 text-slate-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Profil Tokoh Sastra
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mengenal para pengarang dan sastrawan Indonesia
          </p>
        </div>

        <div className="flex justify-center space-x-4 mb-12">
          <button
            onClick={() => setActiveTab('pengarang')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === 'pengarang'
                ? 'bg-slate-700 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-slate-50 shadow'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span>Pengarang Novel</span>
          </button>
          <button
            onClick={() => setActiveTab('sastrawan')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === 'sastrawan'
                ? 'bg-slate-700 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-slate-50 shadow'
            }`}
          >
            <Award className="w-5 h-5" />
            <span>Sastrawan</span>
          </button>
        </div>

        {activeTab === 'pengarang' && (
          <div className="space-y-8">
            {pengarangList.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-600">Belum ada profil pengarang yang dipublikasikan.</p>
              </div>
            ) : (
              pengarangList.map((pengarang) => (
                <article
                  key={pengarang.id}
                  className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex-shrink-0">
                      <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center shadow-lg">
                        {pengarang.image_url ? (
                          <img
                            src={pengarang.image_url}
                            alt={pengarang.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <User className="w-24 h-24 text-white" />
                        )}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        {pengarang.name}
                      </h2>
                      <p className="text-gray-600 mb-6">
                        Lahir: {pengarang.birth_date}
                      </p>
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Biografi</h3>
                        <p className="text-gray-700 leading-relaxed">
                          {pengarang.biography}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Karya Terkenal</h3>
                        <div className="flex flex-wrap gap-2">
                          {pengarang.notable_works.map((work, index) => (
                            <span
                              key={index}
                              className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
                            >
                              {work}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {activeTab === 'sastrawan' && (
          <div className="space-y-8">
            {sastrawanList.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-600">Belum ada profil sastrawan yang dipublikasikan.</p>
              </div>
            ) : (
              sastrawanList.map((sastrawan) => (
                <article
                  key={sastrawan.id}
                  className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex-shrink-0">
                      <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
                        {sastrawan.image_url ? (
                          <img
                            src={sastrawan.image_url}
                            alt={sastrawan.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <Award className="w-24 h-24 text-white" />
                        )}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        {sastrawan.name}
                      </h2>
                      <p className="text-gray-600 mb-6">
                        Lahir: {sastrawan.birth_date}
                      </p>
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Biografi</h3>
                        <p className="text-gray-700 leading-relaxed">
                          {sastrawan.biography}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Prestasi</h3>
                        <ul className="space-y-2">
                          {sastrawan.achievements.map((achievement, index) => (
                            <li
                              key={index}
                              className="flex items-start space-x-2 text-gray-700"
                            >
                              <Award className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
