-- ============================================================================
-- Informatics Engineering Student Portfolio - Supabase Schema, RLS, Storage & Seed
-- Jalankan script ini di Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- Extension untuk UUID
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. TABEL PROFILE (Single row / primary profile untuk Hero, About, Student ID & Socials)
-- ----------------------------------------------------------------------------
create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  nickname text not null default 'Najwa',
  headline text not null,
  hero_bio text not null,
  availability_status text not null default 'Open for Internship & Freelance',
  avatar_url text not null default '',
  secondary_photo_url text not null default '',
  cv_url text not null default '',
  university text not null,
  major text not null default 'D4 Teknik Informatika',
  specialization text not null,
  student_id_code text not null default 'TI-2023-042',
  ipk text not null default '3.85',
  about_title text not null default 'About Me',
  about_story text not null,
  certification_label text not null default 'View Certifications & Highlights',
  certification_url text not null default '',
  github_url text not null default '',
  linkedin_url text not null default '',
  email text not null default '',
  updated_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 2. TABEL SKILLS (Tech Stack dikelompokkan dalam 4 kategori sticky notes)
-- ----------------------------------------------------------------------------
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (
    category in (
      'Frontend & Mobile',
      'Backend & API',
      'Data & AI',
      'DevOps & Tools'
    )
  ),
  proficiency text not null default 'Intermediate',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 3. TABEL PROJECTS (Folder Tabs Showcase + Detail Studi Kasus)
-- ----------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null,
  case_study text not null default '',
  tech_stack text[] not null default '{}',
  thumbnail_url text not null default '',
  github_url text not null default '',
  live_demo_url text not null default '',
  folder_color text not null default 'blue' check (
    folder_color in ('cream', 'blue', 'butter', 'taupe')
  ),
  is_featured boolean not null default true,
  sort_order integer not null default 0,
  period text not null default '',
  gallery_images text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 4. TABEL EXPERIENCES (Postage Stamp Frame: Magang, Asisten Praktikum, Organisasi, Lomba, Sertifikasi)
-- ----------------------------------------------------------------------------
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  organization text not null,
  category text not null default 'Magang' check (
    category in (
      'Magang',
      'Asisten Praktikum',
      'Organisasi',
      'Lomba',
      'Sertifikasi'
    )
  ),
  period text not null,
  description text not null,
  highlight_badge text not null default '',
  image_url text,
  gallery_images text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 4b. TABEL PERSONAL SKILLS (Soft skills di bawah Tech Stack)
-- ----------------------------------------------------------------------------
create table if not exists public.personal_skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  icon text not null default 'sparkles',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Migrasi aman bila tabel experiences sudah dibuat sebelumnya
alter table public.experiences
  add column if not exists image_url text;

-- Galeri foto pengalaman (kompatibel mundur dengan image_url)
alter table public.experiences
  add column if not exists gallery_images text[] not null default '{}';
update public.experiences
set gallery_images = array[image_url]
where (gallery_images is null or cardinality(gallery_images) = 0)
  and image_url is not null and image_url <> '';

-- Migrasi aman bila tabel profile sudah dibuat sebelumnya
alter table public.profile
  add column if not exists ipk text not null default '3.85';

-- Kolom periode & galeri proyek (kompatibel mundur dengan thumbnail_url)
alter table public.projects
  add column if not exists period text not null default '';
alter table public.projects
  add column if not exists gallery_images text[] not null default '{}';
update public.projects
set gallery_images = array[thumbnail_url]
where (gallery_images is null or cardinality(gallery_images) = 0)
  and thumbnail_url <> '';

-- Judul About disederhanakan dari judul lama
update public.profile
set about_title = 'About Me'
where about_title = 'Cerita di Balik Kode';

-- Identitas profil diperbarui (baris seed dengan id tetap)
update public.profile
set
  full_name = 'Najwa Alya Nurizzah',
  nickname = 'Najwa',
  university = 'Politeknik Negeri Malang',
  major = 'D4 Teknik Informatika',
  cv_url = '/cv-najwa-alya-nurizzah.svg',
  email = 'najwa.alya@informatika.dev'
where id = '00000000-0000-0000-0000-000000000001'::uuid;

-- Terjemahan konten seed profil ke Bahasa Inggris
update public.profile
set headline = 'Building clean code, human-centered interfaces, and intelligent systems.',
    hero_bio = 'Final-year Informatics Engineering student focused on Full-Stack Web Engineering, UI Systems, and applied AI integration. I enjoy building digital products that are functional and feel warm to use.'
where headline = 'Merancang kode yang rapi, antarmuka humanis, dan sistem cerdas.';

update public.profile
set about_story = E'My journey in Informatics Engineering began with curiosity about how lines of code can turn ideas into applications that help thousands of people. Since my second year, I have actively served as a Web Programming and Database practicum assistant while building real-world projects.\n\nOutside the classroom, I enjoy exploring Next.js architecture, designing scalable APIs, and testing lightweight machine-learning models for education and campus productivity case studies.'
where headline = 'Building clean code, human-centered interfaces, and intelligent systems.';

update public.profile
set certification_label = 'View Certifications & Highlights'
where certification_label in ('Lihat Sertifikasi & Highlight', 'Lihat Kredensial & Sertifikasi');

-- Terjemahan personal skills seed ke Bahasa Inggris
update public.personal_skills set name = 'Effective Communication', description = 'Skilled at articulating ideas clearly and collaborating across teams.' where sort_order = 1;
update public.personal_skills set name = 'Leadership', description = 'Experienced in leading teams and coordinating organizational initiatives.' where sort_order = 2;
update public.personal_skills set name = 'Teamwork', description = 'Collaborative mindset in working with diverse stakeholders toward shared goals.' where sort_order = 3;
update public.personal_skills set name = 'Time Management', description = 'Disciplined in prioritizing tasks and delivering work on schedule.' where sort_order = 4;
update public.personal_skills set name = 'Critical Thinking', description = 'Analytical approach to solving complex problems and making sound decisions.' where sort_order = 5;
update public.personal_skills set name = 'Adaptability', description = 'Quick to adjust to new environments, workflows, and emerging technologies.' where sort_order = 6;

-- Terjemahan konten proyek seed ke Bahasa Inggris
update public.projects set summary = 'SKS management, practicum scheduling, and graduation-progress tracking for Informatics students with automatic calendar sync.', case_study = E'Background: Students often miss practicum deadlines across courses and lose track of group-project tasks.\n\nTechnical Solution: Built with Next.js App Router, Supabase Realtime, and Row Level Security so each student gets a private workspace plus a collaborative team board.\n\nImpact: Adopted by 320+ students over a one-semester trial, cutting late module submissions by 40%.' where title = 'KampusFlow — Academic Planner';
update public.projects set summary = 'A RAG-based research assistant that summarizes Indonesian and English academic PDFs with automatic page-level citations.', case_study = E'Background: Reviewing dozens of IEEE/ACM papers for a thesis literature review takes hours.\n\nTechnical Solution: A FastAPI PDF-chunking pipeline, pgvector semantic search in PostgreSQL, and an interactive UI with source highlighting.\n\nImpact: 2nd place at the Campus Innovation Hackathon; literature screening time cut by up to 60%.' where title = 'AksaraAI — Paper Summarizer';
update public.projects set summary = 'Automated grading system for Data Structures & Algorithms practicum assignments using isolated sandbox containers and complexity analytics.', case_study = E'Background: Teaching assistants spent hours manually reviewing 100+ C++ and Python submissions every week.\n\nTechnical Solution: A Docker-based execution worker with strict memory/CPU limits plus a test-case metrics dashboard with real-time monitoring.\n\nImpact: Deterministically grades 1,400+ student submissions per month, safely and at scale.' where title = 'CodeLab Grader — Auto Judge';
update public.projects set title = 'RasaLoka — MSME Inventory', summary = 'A lightweight offline-first POS & inventory web app for local culinary MSMEs with data-driven restock recommendations.', case_study = E'Background: Many local MSMEs still track stock manually and frequently run out during peak hours.\n
Technical Solution: Offline-first cashier UI with cloud sync, daily profit reports, and a lightweight regression model for restock recommendations.\n
Impact: Helped 12 university-mentored tenants reduce food waste by up to 25%.' where title = 'RasaLoka — UMKM Inventory';

-- Terjemahan konten pengalaman seed ke Bahasa Inggris
update public.experiences set description = 'Built a customer analytics dashboard module with Next.js and PostgreSQL, optimizing API queries to reduce p95 latency by 38%.' where role = 'Software Engineer Intern (Full-Stack)';
update public.experiences set role = 'Database Practicum Teaching Assistant Coordinator', organization = 'Software Engineering Laboratory', description = 'Mentored 90+ students in relational schema design, normalization, PostgreSQL indexing, and backend API integration.', highlight_badge = '2 Semesters' where role = 'Koordinator Asisten Praktikum Basis Data';
update public.experiences set role = 'Gemastik Finalist — Software Development Division', description = 'Designed and presented AksaraAI for academic literature literacy using a hybrid search architecture and citation verification.', highlight_badge = 'National Top 10' where role = 'Finalis Gemastik Divisi Pengembangan Perangkat Lunak';
update public.experiences set role = 'Head of Research & Education Division', organization = 'Informatics Student Association', description = 'Initiated Web Development & Git Workflow bootcamps for new students and led a 14-person mentor team.', highlight_badge = '400+ Participants' where role = 'Kepala Divisi Ristek & Edukasi';


-- ----------------------------------------------------------------------------
-- 5. TABEL MESSAGES (Inbox Pesan dari Contact Form)
-- ----------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  subject text not null default '',
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 6. ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------
alter table public.profile enable row level security;
alter table public.skills enable row level security;
alter table public.projects enable row level security;
alter table public.experiences enable row level security;
alter table public.personal_skills enable row level security;
alter table public.messages enable row level security;

-- Grant privileges: RLS policy saja tidak cukup. Tanpa GRANT ini query anon
-- dari halaman utama ditolak ("permission denied for table ...", HTTP 401)
-- sehingga aplikasi selalu jatuh ke data fallback/seed.
grant select on public.profile, public.skills, public.projects, public.experiences, public.personal_skills
  to anon, authenticated;
grant select, insert, update, delete
  on public.profile, public.skills, public.projects, public.experiences, public.personal_skills
  to authenticated;
grant insert on public.messages to anon, authenticated;
grant select, update, delete on public.messages to authenticated;

-- Policy: PROFILE
drop policy if exists "Public can view profile" on public.profile;
create policy "Public can view profile"
  on public.profile for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated admin can insert profile" on public.profile;
create policy "Authenticated admin can insert profile"
  on public.profile for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update profile" on public.profile;
create policy "Authenticated admin can update profile"
  on public.profile for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete profile" on public.profile;
create policy "Authenticated admin can delete profile"
  on public.profile for delete
  to authenticated
  using (true);

-- Policy: SKILLS
drop policy if exists "Public can view skills" on public.skills;
create policy "Public can view skills"
  on public.skills for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated admin can insert skills" on public.skills;
create policy "Authenticated admin can insert skills"
  on public.skills for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update skills" on public.skills;
create policy "Authenticated admin can update skills"
  on public.skills for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete skills" on public.skills;
create policy "Authenticated admin can delete skills"
  on public.skills for delete
  to authenticated
  using (true);

-- Policy: PROJECTS
drop policy if exists "Public can view projects" on public.projects;
create policy "Public can view projects"
  on public.projects for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated admin can insert projects" on public.projects;
create policy "Authenticated admin can insert projects"
  on public.projects for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update projects" on public.projects;
create policy "Authenticated admin can update projects"
  on public.projects for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete projects" on public.projects;
create policy "Authenticated admin can delete projects"
  on public.projects for delete
  to authenticated
  using (true);

-- Policy: EXPERIENCES
drop policy if exists "Public can view experiences" on public.experiences;
create policy "Public can view experiences"
  on public.experiences for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated admin can insert experiences" on public.experiences;
create policy "Authenticated admin can insert experiences"
  on public.experiences for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update experiences" on public.experiences;
create policy "Authenticated admin can update experiences"
  on public.experiences for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete experiences" on public.experiences;
create policy "Authenticated admin can delete experiences"
  on public.experiences for delete
  to authenticated
  using (true);

-- Policy: PERSONAL SKILLS
drop policy if exists "Public can view personal skills" on public.personal_skills;
create policy "Public can view personal skills"
  on public.personal_skills for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated admin can insert personal skills" on public.personal_skills;
create policy "Authenticated admin can insert personal skills"
  on public.personal_skills for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update personal skills" on public.personal_skills;
create policy "Authenticated admin can update personal skills"
  on public.personal_skills for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete personal skills" on public.personal_skills;
create policy "Authenticated admin can delete personal skills"
  on public.personal_skills for delete
  to authenticated
  using (true);

-- Policy: MESSAGES (Publik hanya dapat mengirim pesan via INSERT; hanya admin terautentikasi yang dapat membaca/mengelola)
drop policy if exists "Public can send contact messages" on public.messages;
create policy "Public can send contact messages"
  on public.messages for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Authenticated admin can read messages" on public.messages;
create policy "Authenticated admin can read messages"
  on public.messages for select
  to authenticated
  using (true);

drop policy if exists "Authenticated admin can update messages" on public.messages;
create policy "Authenticated admin can update messages"
  on public.messages for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete messages" on public.messages;
create policy "Authenticated admin can delete messages"
  on public.messages for delete
  to authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- 7. STORAGE BUCKET (portfolio-assets) & STORAGE POLICIES
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read access for portfolio-assets" on storage.objects;
create policy "Public read access for portfolio-assets"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'portfolio-assets');

drop policy if exists "Authenticated admin can upload portfolio-assets" on storage.objects;
create policy "Authenticated admin can upload portfolio-assets"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-assets');

drop policy if exists "Authenticated admin can update portfolio-assets" on storage.objects;
create policy "Authenticated admin can update portfolio-assets"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-assets');

drop policy if exists "Authenticated admin can delete portfolio-assets" on storage.objects;
create policy "Authenticated admin can delete portfolio-assets"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-assets');

-- ----------------------------------------------------------------------------
-- 8. DATA SEED AWAL (Informatics Engineering Student)
-- ----------------------------------------------------------------------------
insert into public.profile (
  id,
  full_name,
  nickname,
  headline,
  hero_bio,
  availability_status,
  avatar_url,
  secondary_photo_url,
  cv_url,
  university,
  major,
  specialization,
  student_id_code,
  ipk,
  about_title,
  about_story,
  certification_label,
  certification_url,
  github_url,
  linkedin_url,
  email
)
select
  '00000000-0000-0000-0000-000000000001'::uuid,
  'Najwa Alya Nurizzah',
  'Najwa',
  'Building clean code, human-centered interfaces, and intelligent systems.',
  'Final-year Informatics Engineering student focused on Full-Stack Web Engineering, UI Systems, and applied AI integration. I enjoy building digital products that are functional and feel warm to use.',
  'Open for Software Engineer Intern & Junior Full-Stack',
  '/images/avatar-placeholder.svg',
  '/images/about-placeholder.svg',
  '/cv-najwa-alya-nurizzah.svg',
  'Politeknik Negeri Malang',
  'D4 Teknik Informatika',
  'Full-Stack Web & Applied AI',
  '3442201001',
  '3.85',
  'About Me',
  E'My journey in Informatics Engineering began with curiosity about how lines of code can turn ideas into applications that help thousands of people. Since my second year, I have actively served as a Web Programming and Database practicum assistant while building real-world projects.\n\nOutside the classroom, I enjoy exploring Next.js architecture, designing scalable APIs, and testing lightweight machine-learning models for education and campus productivity case studies.',
  'View Certifications & Highlights',
  'https://www.linkedin.com',
  'https://github.com',
  'https://www.linkedin.com',
  'najwa.alya@informatika.dev'
where not exists (select 1 from public.profile);

insert into public.skills (name, category, proficiency, sort_order)
select * from (
  values
    ('TypeScript', 'Frontend & Mobile', 'Advanced', 1),
    ('Next.js (App Router)', 'Frontend & Mobile', 'Advanced', 2),
    ('React & Tailwind CSS', 'Frontend & Mobile', 'Advanced', 3),
    ('Framer Motion', 'Frontend & Mobile', 'Intermediate', 4),
    ('Flutter', 'Frontend & Mobile', 'Intermediate', 5),
    ('Node.js & Express', 'Backend & API', 'Advanced', 1),
    ('PostgreSQL & Supabase', 'Backend & API', 'Advanced', 2),
    ('REST & GraphQL API', 'Backend & API', 'Intermediate', 3),
    ('FastAPI (Python)', 'Backend & API', 'Intermediate', 4),
    ('Prisma ORM', 'Backend & API', 'Intermediate', 5),
    ('Python & Pandas', 'Data & AI', 'Advanced', 1),
    ('Scikit-Learn & PyTorch', 'Data & AI', 'Intermediate', 2),
    ('RAG & LLM Integration', 'Data & AI', 'Intermediate', 3),
    ('SQL Analytics', 'Data & AI', 'Advanced', 4),
    ('Git & GitHub Actions', 'DevOps & Tools', 'Advanced', 1),
    ('Docker & Compose', 'DevOps & Tools', 'Intermediate', 2),
    ('Vercel & Linux CLI', 'DevOps & Tools', 'Intermediate', 3),
    ('Figma & Postman', 'DevOps & Tools', 'Advanced', 4)
) as seed(name, category, proficiency, sort_order)
where not exists (select 1 from public.skills);

insert into public.projects (title, summary, case_study, tech_stack, thumbnail_url, github_url, live_demo_url, folder_color, is_featured, sort_order, period, gallery_images)
select * from (
  values
    (
      'KampusFlow — Academic Planner',
      'SKS management, practicum scheduling, and graduation-progress tracking for Informatics students with automatic calendar sync.',
      E'Background: Students often miss practicum deadlines across courses and lose track of group-project tasks.

Technical Solution: Built with Next.js App Router, Supabase Realtime, and Row Level Security so each student gets a private workspace plus a collaborative team board.

Impact: Adopted by 320+ students over a one-semester trial, cutting late module submissions by 40%.',
      array['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
      '/images/project-1.svg',
      'https://github.com',
      'https://vercel.com',
      'cream',
      true,
      1,
      'Sep 2025 – Dec 2025',
      array['/images/project-1.svg']
    ),
    (
      'AksaraAI — Paper Summarizer',
      'A RAG-based research assistant that summarizes Indonesian and English academic PDFs with automatic page-level citations.',
      E'Background: Reviewing dozens of IEEE/ACM papers for a thesis literature review takes hours.

Technical Solution: A FastAPI PDF-chunking pipeline, pgvector semantic search in PostgreSQL, and an interactive UI with source highlighting.

Impact: 2nd place at the Campus Innovation Hackathon; literature screening time cut by up to 60%.',
      array['Python', 'FastAPI', 'pgvector', 'Next.js'],
      '/images/project-2.svg',
      'https://github.com',
      'https://vercel.com',
      'taupe',
      true,
      2,
      'Jan 2025 – Mar 2025',
      array['/images/project-2.svg']
    ),
    (
      'CodeLab Grader — Auto Judge',
      'Automated grading system for Data Structures & Algorithms practicum assignments using isolated sandbox containers and complexity analytics.',
      E'Background: Teaching assistants spent hours manually reviewing 100+ C++ and Python submissions every week.

Technical Solution: A Docker-based execution worker with strict memory/CPU limits plus a test-case metrics dashboard with real-time monitoring.

Impact: Deterministically grades 1,400+ student submissions per month, safely and at scale.',
      array['Docker', 'Node.js', 'PostgreSQL', 'TypeScript'],
      '/images/project-3.svg',
      'https://github.com',
      'https://vercel.com',
      'blue',
      true,
      3,
      'Feb 2024 – Jun 2024',
      array['/images/project-3.svg']
    ),
    (
      'RasaLoka — MSME Inventory',
      'A lightweight offline-first POS & inventory web app for local culinary MSMEs with data-driven restock recommendations.',
      E'Background: Many local MSMEs still track stock manually and frequently run out during peak hours.

Technical Solution: Offline-first cashier UI with cloud sync, daily profit reports, and a lightweight regression model for restock recommendations.

Impact: Helped 12 university-mentored tenants reduce food waste by up to 25%.',
      array['React', 'Tailwind CSS', 'Supabase', 'Python'],
      '/images/project-4.svg',
      'https://github.com',
      'https://vercel.com',
      'butter',
      true,
      4,
      'Aug 2024 – Nov 2024',
      array['/images/project-4.svg']
    )
) as seed(title, summary, case_study, tech_stack, thumbnail_url, github_url, live_demo_url, folder_color, is_featured, sort_order)
where not exists (select 1 from public.projects);

insert into public.experiences (role, organization, category, period, description, highlight_badge, image_url, gallery_images, sort_order)
select * from (
  values
    (
      'Software Engineer Intern (Full-Stack)',
      'PT Kreasi Digital Nusantara',
      'Magang',
      'Jun 2025 – Sep 2025',
      'Built a customer analytics dashboard module with Next.js and PostgreSQL, optimizing API queries to reduce p95 latency by 38%.',
      'Top Intern Award',
      '/images/project-1.svg',
      array['/images/project-1.svg'],
      1
    ),
    (
      'Database Practicum Teaching Assistant Coordinator',
      'Software Engineering Laboratory',
      'Asisten Praktikum',
      'Jan 2025 – Des 2025',
      'Mentored 90+ students in relational schema design, normalization, PostgreSQL indexing, and backend API integration.',
      '2 Semesters',
      '/images/project-3.svg',
      array['/images/project-3.svg'],
      2
    ),
    (
      'Gemastik Finalist — Software Development Division',
      'Kemendikbudristek RI',
      'Lomba',
      'Okt 2024',
      'Designed and presented AksaraAI for academic literature literacy using a hybrid search architecture and citation verification.',
      'National Top 10',
      '/images/project-3.svg',
      array['/images/project-3.svg'],
      3
    ),
    (
      'Head of Research & Education Division',
      'Informatics Student Association',
      'Organisasi',
      'Feb 2024 – Jan 2025',
      'Initiated Web Development & Git Workflow bootcamps for new students and led a 14-person mentor team.',
      '400+ Participants',
      '/images/project-4.svg',
      array['/images/project-4.svg'],
      4
    )
) as seed(role, organization, category, period, description, highlight_badge, image_url, sort_order)
where not exists (select 1 from public.experiences);

insert into public.personal_skills (name, description, icon, sort_order)
select * from (
  values
    ('Effective Communication', 'Skilled at articulating ideas clearly and collaborating across teams.', 'message', 1),
    ('Leadership', 'Experienced in leading teams and coordinating organizational initiatives.', 'crown', 2),
    ('Teamwork', 'Collaborative mindset in working with diverse stakeholders toward shared goals.', 'users', 3),
    ('Time Management', 'Disciplined in prioritizing tasks and delivering work on schedule.', 'clock', 4),
    ('Critical Thinking', 'Analytical approach to solving complex problems and making sound decisions.', 'brain', 5),
    ('Adaptability', 'Quick to adjust to new environments, workflows, and emerging technologies.', 'refresh', 6)
) as seed(name, description, icon, sort_order)
where not exists (select 1 from public.personal_skills);

NOTIFY pgrst, 'reload schema';