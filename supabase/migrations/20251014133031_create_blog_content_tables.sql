/*
  # Create Indonesian Literary Blog Database Schema

  ## Overview
  This migration creates the complete database schema for the Indonesian literary blog website
  "Menyelami Bahasa, Menyelami Pikiran". The schema supports various literary content types
  and student submissions.

  ## New Tables

  1. **cerpen** (Short Stories)
     - `id` (uuid, primary key) - Unique identifier
     - `title` (text) - Story title
     - `author` (text) - Author name
     - `content` (text) - Full story content
     - `created_at` (timestamptz) - Creation timestamp

  2. **puisi** (Poems)
     - `id` (uuid, primary key) - Unique identifier
     - `title` (text) - Poem title
     - `author` (text) - Author name
     - `type` (text) - Poem type (e.g., sonnet, free verse, haiku, elegy)
     - `content` (text) - Full poem content
     - `created_at` (timestamptz) - Creation timestamp

  3. **pantun** (Traditional Malay Verses)
     - `id` (uuid, primary key) - Unique identifier
     - `title` (text) - Pantun title
     - `type` (text) - Pantun type (e.g., nasihat, jenaka, teka-teki)
     - `content` (text) - Full pantun content
     - `created_at` (timestamptz) - Creation timestamp

  4. **anekdot** (Anecdotes)
     - `id` (uuid, primary key) - Unique identifier
     - `title` (text) - Anecdote title
     - `theme` (text) - Anecdote theme
     - `content` (text) - Full anecdote content
     - `created_at` (timestamptz) - Creation timestamp

  5. **kata_kata** (Words - Synonyms and Antonyms)
     - `id` (uuid, primary key) - Unique identifier
     - `word` (text) - The word
     - `synonyms` (text[]) - Array of synonyms
     - `antonyms` (text[]) - Array of antonyms
     - `created_at` (timestamptz) - Creation timestamp

  6. **resensi** (Book Reviews)
     - `id` (uuid, primary key) - Unique identifier
     - `novel_title` (text) - Novel title
     - `author` (text) - Novel author
     - `publisher` (text) - Publisher name
     - `year` (integer) - Publication year
     - `review` (text) - Full review content
     - `rating` (integer) - Rating out of 5
     - `created_at` (timestamptz) - Creation timestamp

  7. **pengarang** (Authors)
     - `id` (uuid, primary key) - Unique identifier
     - `name` (text) - Author name
     - `birth_date` (text) - Birth date
     - `biography` (text) - Author biography
     - `notable_works` (text[]) - Array of notable works
     - `image_url` (text) - Profile image URL
     - `created_at` (timestamptz) - Creation timestamp

  8. **sastrawan** (Literary Figures)
     - `id` (uuid, primary key) - Unique identifier
     - `name` (text) - Literary figure name
     - `birth_date` (text) - Birth date
     - `biography` (text) - Biography
     - `achievements` (text[]) - Array of achievements
     - `image_url` (text) - Profile image URL
     - `created_at` (timestamptz) - Creation timestamp

  9. **interviews** (Interview Articles)
     - `id` (uuid, primary key) - Unique identifier
     - `title` (text) - Interview title
     - `interviewee` (text) - Person interviewed
     - `position` (text) - Position of interviewee
     - `theme` (text) - Interview theme
     - `content` (text) - Full interview content
     - `date` (text) - Interview date
     - `created_at` (timestamptz) - Creation timestamp

  10. **submissions** (Student Submissions)
      - `id` (uuid, primary key) - Unique identifier
      - `student_name` (text) - Student name
      - `content_type` (text) - Type of content submitted
      - `title` (text) - Submission title
      - `content` (text) - Submission content
      - `status` (text) - Status: pending, approved, rejected
      - `created_at` (timestamptz) - Creation timestamp

  ## Security
  All tables have Row Level Security (RLS) enabled with policies allowing:
  - Public read access (SELECT) for all content
  - Public insert access (INSERT) only for submissions table
  - No public update or delete access (content management should be done through admin interface)

  ## Notes
  - All IDs use UUID for better scalability
  - All timestamps use timestamptz for proper timezone handling
  - Default values are set for timestamps and status fields
  - Arrays are used for storing multiple related items (synonyms, antonyms, works, etc.)
*/

-- Create cerpen table
CREATE TABLE IF NOT EXISTS cerpen (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE cerpen ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to cerpen"
  ON cerpen FOR SELECT
  TO public
  USING (true);

-- Create puisi table
CREATE TABLE IF NOT EXISTS puisi (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  type text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE puisi ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to puisi"
  ON puisi FOR SELECT
  TO public
  USING (true);

-- Create pantun table
CREATE TABLE IF NOT EXISTS pantun (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  type text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pantun ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to pantun"
  ON pantun FOR SELECT
  TO public
  USING (true);

-- Create anekdot table
CREATE TABLE IF NOT EXISTS anekdot (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  theme text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE anekdot ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to anekdot"
  ON anekdot FOR SELECT
  TO public
  USING (true);

-- Create kata_kata table
CREATE TABLE IF NOT EXISTS kata_kata (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  word text NOT NULL,
  synonyms text[] NOT NULL DEFAULT '{}',
  antonyms text[] NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE kata_kata ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to kata_kata"
  ON kata_kata FOR SELECT
  TO public
  USING (true);

-- Create resensi table
CREATE TABLE IF NOT EXISTS resensi (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  novel_title text NOT NULL,
  author text NOT NULL,
  publisher text NOT NULL,
  year integer NOT NULL,
  review text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE resensi ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to resensi"
  ON resensi FOR SELECT
  TO public
  USING (true);

-- Create pengarang table
CREATE TABLE IF NOT EXISTS pengarang (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  birth_date text NOT NULL,
  biography text NOT NULL,
  notable_works text[] NOT NULL DEFAULT '{}',
  image_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pengarang ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to pengarang"
  ON pengarang FOR SELECT
  TO public
  USING (true);

-- Create sastrawan table
CREATE TABLE IF NOT EXISTS sastrawan (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  birth_date text NOT NULL,
  biography text NOT NULL,
  achievements text[] NOT NULL DEFAULT '{}',
  image_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE sastrawan ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to sastrawan"
  ON sastrawan FOR SELECT
  TO public
  USING (true);

-- Create interviews table
CREATE TABLE IF NOT EXISTS interviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  interviewee text NOT NULL,
  position text NOT NULL,
  theme text NOT NULL,
  content text NOT NULL,
  date text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE interviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to interviews"
  ON interviews FOR SELECT
  TO public
  USING (true);

-- Create submissions table
CREATE TABLE IF NOT EXISTS submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  content_type text NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to submissions"
  ON submissions FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert to submissions"
  ON submissions FOR INSERT
  TO public
  WITH CHECK (true);