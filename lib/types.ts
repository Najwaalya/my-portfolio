export type SkillCategory =
  | 'Frontend & Mobile'
  | 'Backend & API'
  | 'Data & AI'
  | 'DevOps & Tools';

export type FolderColor = 'cream' | 'blue' | 'butter' | 'taupe';

export type ExperienceCategory =
  | 'Magang'
  | 'Asisten Praktikum'
  | 'Organisasi'
  | 'Lomba'
  | 'Sertifikasi';

export interface ProfileData {
  id: string;
  full_name: string;
  nickname: string;
  headline: string;
  hero_bio: string;
  availability_status: string;
  avatar_url: string;
  secondary_photo_url: string;
  cv_url: string;
  university: string;
  major: string;
  specialization: string;
  student_id_code: string;
  ipk: string;
  about_title: string;
  about_story: string;
  certification_label: string;
  certification_url: string;
  github_url: string;
  linkedin_url: string;
  email: string;
  updated_at?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: string;
  sort_order: number;
}

export interface PersonalSkillItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  sort_order: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  case_study: string;
  tech_stack: string[];
  thumbnail_url: string;
  github_url: string;
  live_demo_url: string;
  folder_color: FolderColor;
  is_featured: boolean;
  sort_order: number;
  period: string;
  gallery_images: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  category: ExperienceCategory;
  period: string;
  description: string;
  highlight_badge: string;
  image_url?: string | null;
  gallery_images: string[];
  sort_order: number;
}

export interface MessageItem {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export interface PortfolioData {
  profile: ProfileData;
  skills: SkillItem[];
  personalSkills: PersonalSkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  isFallback: boolean;
}
