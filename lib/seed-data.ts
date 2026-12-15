import type {
  ExperienceItem,
  PersonalSkillItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SkillItem,
} from './types';

export const SEED_PROFILE: ProfileData = {
  id: '00000000-0000-0000-0000-000000000001',
  full_name: 'Najwa Alya Nurizzah',
  nickname: 'Najwa',
  headline: 'Building clean code, human-centered interfaces, and intelligent systems.',
  hero_bio:
    'Final-year Informatics Engineering student focused on Full-Stack Web Engineering, UI Systems, and applied AI integration. I enjoy building digital products that are functional and feel warm to use.',
  availability_status: 'Open for Software Engineer Intern & Junior Full-Stack',
  avatar_url: '/images/avatar-placeholder.svg',
  secondary_photo_url: '/images/about-placeholder.svg',
  cv_url: '/cv-najwa-alya-nurizzah.svg',
  university: 'Politeknik Negeri Malang',
  major: 'D4 Teknik Informatika',
  specialization: 'Full-Stack Web & Applied AI',
  student_id_code: '3442201001',
  ipk: '3.85',
  about_title: 'About Me',
  about_story:
    'My journey in Informatics Engineering began with curiosity about how lines of code can turn ideas into applications that help thousands of people. Since my second year, I have actively served as a Web Programming and Database practicum assistant while building real-world projects.\n\nOutside the classroom, I enjoy exploring Next.js architecture, designing scalable APIs, and testing lightweight machine-learning models for education and campus productivity case studies.',
  certification_label: 'View Certifications & Highlights',
  certification_url: '#experience',
  github_url: 'https://github.com',
  linkedin_url: 'https://www.linkedin.com',
  email: 'najwa.alya@informatika.dev',
};

export const SEED_SKILLS: SkillItem[] = [
  {
    id: 'seed-skill-1',
    name: 'TypeScript',
    category: 'Frontend & Mobile',
    proficiency: 'Advanced',
    sort_order: 1,
  },
  {
    id: 'seed-skill-2',
    name: 'Next.js (App Router)',
    category: 'Frontend & Mobile',
    proficiency: 'Advanced',
    sort_order: 2,
  },
  {
    id: 'seed-skill-3',
    name: 'React & Tailwind CSS',
    category: 'Frontend & Mobile',
    proficiency: 'Advanced',
    sort_order: 3,
  },
  {
    id: 'seed-skill-4',
    name: 'Framer Motion',
    category: 'Frontend & Mobile',
    proficiency: 'Intermediate',
    sort_order: 4,
  },
  {
    id: 'seed-skill-5',
    name: 'Flutter',
    category: 'Frontend & Mobile',
    proficiency: 'Intermediate',
    sort_order: 5,
  },
  {
    id: 'seed-skill-6',
    name: 'Node.js & Express',
    category: 'Backend & API',
    proficiency: 'Advanced',
    sort_order: 1,
  },
  {
    id: 'seed-skill-7',
    name: 'PostgreSQL & Supabase',
    category: 'Backend & API',
    proficiency: 'Advanced',
    sort_order: 2,
  },
  {
    id: 'seed-skill-8',
    name: 'REST & GraphQL API',
    category: 'Backend & API',
    proficiency: 'Intermediate',
    sort_order: 3,
  },
  {
    id: 'seed-skill-9',
    name: 'FastAPI (Python)',
    category: 'Backend & API',
    proficiency: 'Intermediate',
    sort_order: 4,
  },
  {
    id: 'seed-skill-10',
    name: 'Prisma ORM',
    category: 'Backend & API',
    proficiency: 'Intermediate',
    sort_order: 5,
  },
  {
    id: 'seed-skill-11',
    name: 'Python & Pandas',
    category: 'Data & AI',
    proficiency: 'Advanced',
    sort_order: 1,
  },
  {
    id: 'seed-skill-12',
    name: 'Scikit-Learn & PyTorch',
    category: 'Data & AI',
    proficiency: 'Intermediate',
    sort_order: 2,
  },
  {
    id: 'seed-skill-13',
    name: 'RAG & LLM Integration',
    category: 'Data & AI',
    proficiency: 'Intermediate',
    sort_order: 3,
  },
  {
    id: 'seed-skill-14',
    name: 'SQL Analytics',
    category: 'Data & AI',
    proficiency: 'Advanced',
    sort_order: 4,
  },
  {
    id: 'seed-skill-15',
    name: 'Git & GitHub Actions',
    category: 'DevOps & Tools',
    proficiency: 'Advanced',
    sort_order: 1,
  },
  {
    id: 'seed-skill-16',
    name: 'Docker & Compose',
    category: 'DevOps & Tools',
    proficiency: 'Intermediate',
    sort_order: 2,
  },
  {
    id: 'seed-skill-17',
    name: 'Vercel & Linux CLI',
    category: 'DevOps & Tools',
    proficiency: 'Intermediate',
    sort_order: 3,
  },
  {
    id: 'seed-skill-18',
    name: 'Figma & Postman',
    category: 'DevOps & Tools',
    proficiency: 'Advanced',
    sort_order: 4,
  },
];

export const SEED_PROJECTS: ProjectItem[] = [
  {
    id: 'seed-project-1',
    title: 'KampusFlow — Academic Planner',
    summary:
      'SKS management, practicum scheduling, and graduation-progress tracking for Informatics students with automatic calendar sync.',
    case_study:
      'Background: Students often miss practicum deadlines across courses and lose track of group-project tasks.\n\nTechnical Solution: Built with Next.js App Router, Supabase Realtime, and Row Level Security so each student gets a private workspace plus a collaborative team board.\n\nImpact: Adopted by 320+ students over a one-semester trial, cutting late module submissions by 40%.',
    tech_stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    thumbnail_url: '/images/project-1.svg',
    github_url: 'https://github.com',
    live_demo_url: 'https://vercel.com',
    folder_color: 'cream',
    is_featured: true,
    sort_order: 1,
    period: 'Sep 2025 – Dec 2025',
    gallery_images: ['/images/project-1.svg'],
  },
  {
    id: 'seed-project-2',
    title: 'AksaraAI — Paper Summarizer',
    summary:
      'A RAG-based research assistant that summarizes Indonesian and English academic PDFs with automatic page-level citations.',
    case_study:
      'Background: Reviewing dozens of IEEE/ACM papers for a thesis literature review takes hours.\n\nTechnical Solution: A FastAPI PDF-chunking pipeline, pgvector semantic search in PostgreSQL, and an interactive UI with source highlighting.\n\nImpact: 2nd place at the Campus Innovation Hackathon; literature screening time cut by up to 60%.',
    tech_stack: ['Python', 'FastAPI', 'pgvector', 'Next.js'],
    thumbnail_url: '/images/project-2.svg',
    github_url: 'https://github.com',
    live_demo_url: 'https://vercel.com',
    folder_color: 'taupe',
    is_featured: true,
    sort_order: 2,
    period: 'Jan 2025 – Mar 2025',
    gallery_images: ['/images/project-2.svg'],
  },
  {
    id: 'seed-project-3',
    title: 'CodeLab Grader — Auto Judge',
    summary:
      'Automated grading system for Data Structures & Algorithms practicum assignments using isolated sandbox containers and complexity analytics.',
    case_study:
      'Background: Teaching assistants spent hours manually reviewing 100+ C++ and Python submissions every week.\n\nTechnical Solution: A Docker-based execution worker with strict memory/CPU limits plus a test-case metrics dashboard with real-time monitoring.\n\nImpact: Deterministically grades 1,400+ student submissions per month, safely and at scale.',
    tech_stack: ['Docker', 'Node.js', 'PostgreSQL', 'TypeScript'],
    thumbnail_url: '/images/project-3.svg',
    github_url: 'https://github.com',
    live_demo_url: 'https://vercel.com',
    folder_color: 'blue',
    is_featured: true,
    sort_order: 3,
    period: 'Feb 2024 – Jun 2024',
    gallery_images: ['/images/project-3.svg'],
  },
  {
    id: 'seed-project-4',
    title: 'RasaLoka — MSME Inventory',
    summary:
      'A lightweight offline-first POS & inventory web app for local culinary MSMEs with data-driven restock recommendations.',
    case_study:
      'Background: Many local MSMEs still track stock manually and frequently run out during peak hours.\n\nTechnical Solution: Offline-first cashier UI with cloud sync, daily profit reports, and a lightweight regression model for restock recommendations.\n\nImpact: Helped 12 university-mentored tenants reduce food waste by up to 25%.',
    tech_stack: ['React', 'Tailwind CSS', 'Supabase', 'Python'],
    thumbnail_url: '/images/project-4.svg',
    github_url: 'https://github.com',
    live_demo_url: 'https://vercel.com',
    folder_color: 'butter',
    is_featured: true,
    sort_order: 4,
    period: 'Aug 2024 – Nov 2024',
    gallery_images: ['/images/project-4.svg'],
  },
];

export const SEED_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'seed-exp-1',
    role: 'Software Engineer Intern (Full-Stack)',
    organization: 'PT Kreasi Digital Nusantara',
    category: 'Magang',
    period: 'Jun 2025 – Sep 2025',
    description:
      'Built a customer analytics dashboard module with Next.js and PostgreSQL, optimizing API queries to reduce p95 latency by 38%.',
    highlight_badge: 'Top Intern Award',
    image_url: '/images/project-1.svg',
    gallery_images: ['/images/project-1.svg'],
    sort_order: 1,
  },
  {
    id: 'seed-exp-2',
    role: 'Database Practicum Teaching Assistant Coordinator',
    organization: 'Software Engineering Laboratory',
    category: 'Asisten Praktikum',
    period: 'Jan 2025 – Des 2025',
    description:
      'Mentored 90+ students in relational schema design, normalization, PostgreSQL indexing, and backend API integration.',
    highlight_badge: '2 Semesters',
    image_url: '/images/project-3.svg',
    gallery_images: ['/images/project-3.svg'],
    sort_order: 2,
  },
  {
    id: 'seed-exp-3',
    role: 'Gemastik Finalist — Software Development Division',
    organization: 'Kemendikbudristek RI',
    category: 'Lomba',
    period: 'Okt 2024',
    description:
      'Designed and presented AksaraAI for academic literature literacy using a hybrid search architecture and citation verification.',
    highlight_badge: 'National Top 10',
    image_url: '/images/project-3.svg',
    gallery_images: ['/images/project-3.svg'],
    sort_order: 3,
  },
  {
    id: 'seed-exp-4',
    role: 'Head of Research & Education Division',
    organization: 'Informatics Student Association',
    category: 'Organisasi',
    period: 'Feb 2024 – Jan 2025',
    description:
      'Initiated Web Development & Git Workflow bootcamps for new students and led a 14-person mentor team.',
    highlight_badge: '400+ Participants',
    image_url: '/images/project-4.svg',
    gallery_images: ['/images/project-4.svg'],
    sort_order: 4,
  },
];

export const SEED_PERSONAL_SKILLS: PersonalSkillItem[] = [
  {
    id: 'seed-personal-1',
    name: 'Effective Communication',
    description: 'Skilled at articulating ideas clearly and collaborating across teams.',
    icon: 'message',
    sort_order: 1,
  },
  {
    id: 'seed-personal-2',
    name: 'Leadership',
    description:
      'Experienced in leading teams and coordinating organizational initiatives.',
    icon: 'crown',
    sort_order: 2,
  },
  {
    id: 'seed-personal-3',
    name: 'Teamwork',
    description:
      'Collaborative mindset in working with diverse stakeholders toward shared goals.',
    icon: 'users',
    sort_order: 3,
  },
  {
    id: 'seed-personal-4',
    name: 'Time Management',
    description:
      'Disciplined in prioritizing tasks and delivering work on schedule.',
    icon: 'clock',
    sort_order: 4,
  },
  {
    id: 'seed-personal-5',
    name: 'Critical Thinking',
    description: 'Analytical approach to solving complex problems and making sound decisions.',
    icon: 'brain',
    sort_order: 5,
  },
  {
    id: 'seed-personal-6',
    name: 'Adaptability',
    description: 'Quick to adjust to new environments, workflows, and emerging technologies.',
    icon: 'refresh',
    sort_order: 6,
  },
];

export const SEED_PORTFOLIO_DATA: PortfolioData = {
  profile: SEED_PROFILE,
  skills: SEED_SKILLS,
  personalSkills: SEED_PERSONAL_SKILLS,
  projects: SEED_PROJECTS,
  experiences: SEED_EXPERIENCES,
  isFallback: true,
};
