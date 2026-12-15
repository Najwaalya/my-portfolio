import { connection } from 'next/server';
import {
  SEED_EXPERIENCES,
  SEED_PERSONAL_SKILLS,
  SEED_PORTFOLIO_DATA,
  SEED_PROFILE,
  SEED_PROJECTS,
  SEED_SKILLS,
} from './seed-data';
import { createPublicSupabaseClient } from './supabase/server';
import type {
  ExperienceItem,
  PersonalSkillItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SkillItem,
} from './types';

export async function getPortfolioData(): Promise<PortfolioData> {
  await connection();

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return SEED_PORTFOLIO_DATA;
  }

  try {
    const [
      profileRes,
      skillsRes,
      personalSkillsRes,
      projectsRes,
      experiencesRes,
    ] = await Promise.all([
        supabase.from('profile').select('*').limit(1).maybeSingle(),
        supabase
          .from('skills')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase
          .from('personal_skills')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase
          .from('projects')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase
          .from('experiences')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true }),
      ]);

    const profile: ProfileData = {
      ...SEED_PROFILE,
      ...((profileRes.data as ProfileData | null) ?? {}),
    };
    const skills =
      skillsRes.data && skillsRes.data.length > 0
        ? (skillsRes.data as SkillItem[])
        : SEED_SKILLS;
    const personalSkills =
      personalSkillsRes.data && personalSkillsRes.data.length > 0
        ? (personalSkillsRes.data as PersonalSkillItem[])
        : SEED_PERSONAL_SKILLS;
    const projects =
      projectsRes.data && projectsRes.data.length > 0
        ? (projectsRes.data as ProjectItem[]).map((project) => ({
            ...project,
            period: project.period ?? '',
            gallery_images: Array.isArray(project.gallery_images)
              ? project.gallery_images
              : [],
          }))
        : SEED_PROJECTS;
    const experiences =
      experiencesRes.data && experiencesRes.data.length > 0
        ? (experiencesRes.data as ExperienceItem[]).map((experience) => ({
            ...experience,
            gallery_images: Array.isArray(experience.gallery_images)
              ? experience.gallery_images
              : [],
          }))
        : SEED_EXPERIENCES;

    const isFallback =
      !profileRes.data &&
      (!skillsRes.data || skillsRes.data.length === 0) &&
      (!personalSkillsRes.data || personalSkillsRes.data.length === 0) &&
      (!projectsRes.data || projectsRes.data.length === 0) &&
      (!experiencesRes.data || experiencesRes.data.length === 0);

    return {
      profile,
      skills,
      personalSkills,
      projects,
      experiences,
      isFallback,
    };
  } catch {
    return SEED_PORTFOLIO_DATA;
  }
}
