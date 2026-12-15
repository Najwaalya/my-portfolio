# Portofolio Personal Full-Stack — Teknik Informatika

Aplikasi web portofolio personal bergaya *editorial scrapbook* untuk mahasiswi/developer Teknik Informatika, dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, dan **Supabase** (PostgreSQL, Auth, & Storage) lengkap dengan **Admin CMS Dashboard** (`/admin`).

## Fitur Utama

- **Halaman Publik (`/`)**:
  - **Top Bar & Hero Section** (`#9BBAD1` & `#F8F5F0`) dengan foto beraksen amplop segel lilin biru & monogram stempel SVG.
  - **Marquee Divider** horizontal dengan ikon bintang SVG.
  - **Quick Student ID & About Me** (*index card* berklip kertas SVG di atas pola Dusty Sky Blue `#9BBAD1` + cerita latar belakang IT di atas garis vertikal biru lembut `#DCE8F2` & `#F8F5F0`).
  - **Tech Stack & Core Skills** di atas latar gelap Chocopie (`#432f2e`) dengan 4 kartu *sticky notes* (*Frontend & Mobile*, *Backend & API*, *Data & AI*, *DevOps & Tools*).
  - **Projects Showcase** bergaya *File Folder Tabs* 2x2 dengan preview screenshot menyembul dan **Modal Studi Kasus** interaktif.
  - **Experience & Achievements** dalam bingkai prangko (*Postage Stamp SVG*) di atas garis vertikal Blue.
  - **Contact Form & Footer** terhubung langsung ke tabel `messages` di Supabase.
  - Dilengkapi **fallback data seed awal** sehingga halaman langsung tampil penuh bahkan sebelum database diisi.
- **Admin CMS (`/login` & `/admin`)**:
  - Autentikasi aman menggunakan Supabase Auth (Email & Password) dengan proteksi rute di `proxy.ts` dan verifikasi server-side.
  - Edit **Profile & Hero** (termasuk upload foto profil & file CV ke Supabase Storage `portfolio-assets`).
  - Edit **About & Student ID**.
  - **Tech Stack Manager** (CRUD skill & kategori).
  - **Projects Manager** (CRUD, atur urutan tampil, upload thumbnail, tags, GitHub/Live Demo, & studi kasus).
  - **Experience Manager** (CRUD magang, asisten praktikum, organisasi, lomba, sertifikasi).
  - **Inbox Pesan** untuk membaca, menandai sudah dibaca, dan menghapus pesan dari pengunjung.

---

## Cara Setup & Menjalankan SQL Schema di Supabase

### 1. Buat Project Supabase & Salin Environment Variables
1. Masuk ke [Supabase Dashboard](https://supabase.com/dashboard) dan buat project baru.
2. Buka **Project Settings → API** (atau **Connect**), lalu salin **Project URL** dan **anon / publishable key**.
3. Duplikat file `.env.example` menjadi `.env.local` di root project:
   ```bash
   cp .env.example .env.local
   ```
4. Isi `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

### 2. Jalankan SQL Schema di Supabase Dashboard
1. Di Supabase Dashboard project Anda, buka menu **SQL Editor** di sidebar kiri.
2. Klik **New Query**.
3. Salin seluruh isi file `supabase/schema.sql` ke dalam editor tersebut.
4. Klik **Run** (atau `Ctrl+Enter`).
   Script ini otomatis membuat:
   - Tabel `profile`, `skills`, `projects`, `experiences`, dan `messages`.
   - Aturan **Row Level Security (RLS)** (publik hanya bisa `SELECT` konten & `INSERT` pesan contact; hanya user terautentikasi yang bisa mengubah konten atau membaca inbox).
   - Bucket Storage publik bernama `portfolio-assets` beserta policy upload untuk admin.
   - Data seed awal untuk portofolio mahasiswi Teknik Informatika.

### 3. Buat Akun Admin di Supabase Auth
1. Di Supabase Dashboard, buka **Authentication → Users**.
2. Klik **Add user → Create new user**.
3. Masukkan email & password admin yang ingin digunakan untuk login di `/login`.

### 4. Jalankan Aplikasi Secara Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000` untuk melihat halaman publik dan `http://localhost:3000/login` untuk masuk ke Admin CMS.
