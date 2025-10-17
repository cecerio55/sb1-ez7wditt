import { Creator, BlogPreview } from '../types';

export const creators: Creator[] = [
  { id: 1, name: 'Cesar', role: 'Editor & Penulis' },
  { id: 2, name: 'Ardit', role: 'Kurator Konten' },
  { id: 3, name: 'Sofia', role: 'Penyunting' },
  { id: 4, name: 'Cinta', role: 'Desainer Visual' },
  { id: 5, name: 'Alex', role: 'Peneliti Bahasa' },
  { id: 6, name: 'Sulton', role: 'Kontributor Sastra' }
];

export const blogPreviews: BlogPreview[] = [
  {
    id: 1,
    title: 'Menyelami Makna di Balik Kata',
    excerpt: 'Bahasa bukan sekadar alat komunikasi, tetapi cerminan dari cara kita berpikir dan memahami dunia di sekitar kita.',
    category: 'Esai'
  },
  {
    id: 2,
    title: 'Keindahan Pantun dalam Budaya Nusantara',
    excerpt: 'Pantun merupakan warisan budaya yang sarat akan makna dan filosofi kehidupan masyarakat Indonesia.',
    category: 'Budaya'
  },
  {
    id: 3,
    title: 'Puisi sebagai Ekspresi Jiwa',
    excerpt: 'Dalam setiap bait puisi, tersimpan emosi dan pemikiran yang mampu menyentuh relung hati pembacanya.',
    category: 'Sastra'
  },
  {
    id: 4,
    title: 'Meniru atau Memahami?',
    excerpt: 'Kita sering kali hanya meniru bahasa tanpa benar-benar memahami esensi dan kedalaman maknanya.',
    category: 'Refleksi'
  },
  {
    id: 5,
    title: 'Sinonim dan Antonim: Permainan Kata',
    excerpt: 'Kekayaan bahasa terletak pada variasi kata yang dapat digunakan untuk mengungkapkan satu makna.',
    category: 'Linguistik'
  }
];
