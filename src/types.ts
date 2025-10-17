export interface Creator {
  id: number;
  name: string;
  role: string;
  imageUrl?: string;
}

export interface BlogPreview {
  id: number;
  title: string;
  excerpt: string;
  category: string;
}

export interface Cerpen {
  id: number;
  title: string;
  author: string;
  content: string;
  created_at: string;
}

export interface Puisi {
  id: number;
  title: string;
  author: string;
  type: string;
  content: string;
  created_at: string;
}

export interface Pantun {
  id: number;
  title: string;
  type: string;
  content: string;
  created_at: string;
}

export interface Anekdot {
  id: number;
  title: string;
  theme: string;
  content: string;
  created_at: string;
}

export interface KataKata {
  id: number;
  word: string;
  synonyms: string[];
  antonyms: string[];
}

export interface Resensi {
  id: number;
  novel_title: string;
  author: string;
  publisher: string;
  year: number;
  review: string;
  rating: number;
  created_at: string;
}

export interface Pengarang {
  id: number;
  name: string;
  birth_date: string;
  biography: string;
  notable_works: string[];
  image_url?: string;
}

export interface Sastrawan {
  id: number;
  name: string;
  birth_date: string;
  biography: string;
  achievements: string[];
  image_url?: string;
}

export interface Interview {
  id: number;
  title: string;
  interviewee: string;
  position: string;
  theme: string;
  content: string;
  date: string;
  created_at: string;
}

export interface Submission {
  id: number;
  student_name: string;
  content_type: string;
  title: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}
