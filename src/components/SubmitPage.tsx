import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Send, CheckCircle } from 'lucide-react';

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    studentName: '',
    contentType: 'cerpen',
    title: '',
    content: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const contentTypes = [
    { value: 'cerpen', label: 'Cerpen' },
    { value: 'puisi', label: 'Puisi' },
    { value: 'pantun', label: 'Pantun' },
    { value: 'anekdot', label: 'Anekdot' },
    { value: 'artikel', label: 'Artikel' },
    { value: 'esai', label: 'Esai' },
    { value: 'lainnya', label: 'Lainnya' }
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from('submissions').insert([
        {
          student_name: formData.studentName,
          content_type: formData.contentType,
          title: formData.title,
          content: formData.content,
          status: 'pending'
        }
      ]);

      if (error) throw error;

      setSubmitted(true);
      setFormData({
        studentName: '',
        contentType: 'cerpen',
        title: '',
        content: ''
      });

      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting:', error);
      alert('Terjadi kesalahan saat mengirim kontribusi. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-100 rounded-full mb-4">
            <Send className="w-8 h-8 text-sky-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ruang Kontribusi Murid
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bagikan karya tulismu dan jadilah bagian dari blog literasi ini
          </p>
        </div>

        {submitted && (
          <div className="mb-8 bg-emerald-50 border border-emerald-200 rounded-xl p-6 flex items-center space-x-4 animate-fade-in">
            <CheckCircle className="w-8 h-8 text-emerald-600 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-emerald-900 mb-1">Kontribusi Berhasil Dikirim!</h3>
              <p className="text-emerald-700 text-sm">
                Terima kasih atas kontribusimu. Tim kami akan meninjau karyamu segera.
              </p>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="studentName" className="block text-sm font-semibold text-gray-900 mb-2">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="studentName"
                required
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-sky-500 focus:outline-none transition-colors"
                placeholder="Masukkan nama lengkapmu"
              />
            </div>

            <div>
              <label htmlFor="contentType" className="block text-sm font-semibold text-gray-900 mb-2">
                Jenis Konten <span className="text-red-500">*</span>
              </label>
              <select
                id="contentType"
                required
                value={formData.contentType}
                onChange={(e) => setFormData({ ...formData, contentType: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-sky-500 focus:outline-none transition-colors"
              >
                {contentTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="title" className="block text-sm font-semibold text-gray-900 mb-2">
                Judul <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="title"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-sky-500 focus:outline-none transition-colors"
                placeholder="Masukkan judul karyamu"
              />
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-semibold text-gray-900 mb-2">
                Konten <span className="text-red-500">*</span>
              </label>
              <textarea
                id="content"
                required
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={12}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-sky-500 focus:outline-none transition-colors resize-none"
                placeholder="Tulis karyamu di sini..."
              />
              <p className="mt-2 text-sm text-gray-500">
                Tips: Untuk puisi atau pantun, pisahkan setiap baris dengan Enter.
              </p>
            </div>

            <div className="bg-sky-50 border border-sky-200 rounded-lg p-4">
              <p className="text-sm text-sky-900">
                <strong>Catatan:</strong> Semua kontribusi akan ditinjau oleh tim redaksi sebelum dipublikasikan.
                Pastikan karya yang kamu kirim adalah hasil karya sendiri dan sesuai dengan norma kesopanan.
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Mengirim...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Kirim Kontribusi</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Panduan Kontribusi</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">1. Keaslian Karya</h3>
              <p>Pastikan karya yang kamu kirim adalah hasil karya sendiri dan bukan hasil plagiat.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">2. Bahasa yang Baik</h3>
              <p>Gunakan Bahasa Indonesia yang baik dan benar sesuai dengan EYD.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">3. Konten Positif</h3>
              <p>Hindari konten yang mengandung unsur SARA, kekerasan, atau hal negatif lainnya.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">4. Proses Peninjauan</h3>
              <p>Tim kami akan meninjau karyamu dalam 3-5 hari kerja. Kamu akan melihat karyamu terpublikasi jika disetujui.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
