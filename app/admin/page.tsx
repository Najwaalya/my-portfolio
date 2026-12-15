import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { SEED_PROFILE } from '@/lib/seed-data';
import type {
  ExperienceItem,
  MessageItem,
  PersonalSkillItem,
  ProfileData,
  ProjectItem,
  SkillItem,
} from '@/lib/types';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

async function AdminContent() {
  await connection();

  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    redirect('/login');
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect('/login');
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const [
    profileRes,
    skillsRes,
    personalSkillsRes,
    projectsRes,
    experiencesRes,
    messagesRes,
  ] = await Promise.all([
    supabase.from('profile').select('*').limit(1).maybeSingle(),
    supabase
      .from('skills')
      .select('*')
      .order('sort_order', { ascending: true }),
    supabase
      .from('personal_skills')
      .select('*')
      .order('sort_order', { ascending: true }),
      supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true }),
      supabase
        .from('experiences')
        .select('*')
        .order('sort_order', { ascending: true }),
      supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false }),
    ]);

  const initialProfile: ProfileData = {
    ...SEED_PROFILE,
    ...((profileRes.data as ProfileData | null) ?? {}),
  };
  const initialSkills = (skillsRes.data as SkillItem[] | null) ?? [];
  const initialPersonalSkills =
    (personalSkillsRes.data as PersonalSkillItem[] | null) ?? [];
  const initialProjects = (
    (projectsRes.data as ProjectItem[] | null) ?? []
  ).map((project) => ({
    ...project,
    period: project.period ?? '',
    gallery_images: Array.isArray(project.gallery_images)
      ? project.gallery_images
      : [],
  }));
  const initialExperiences = (
    (experiencesRes.data as ExperienceItem[] | null) ?? []
  ).map((experience) => ({
    ...experience,
    gallery_images: Array.isArray(experience.gallery_images)
      ? experience.gallery_images
      : [],
  }));
  const initialMessages = (messagesRes.data as MessageItem[] | null) ?? [];

  return (
    <AdminDashboard
      userEmail={user.email ?? 'admin'}
      initialProfile={initialProfile}
      initialSkills={initialSkills}
      initialPersonalSkills={initialPersonalSkills}
      initialProjects={initialProjects}
      initialExperiences={initialExperiences}
      initialMessages={initialMessages}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#EFE7DC] text-sm font-semibold text-[#432f2e] dark:bg-[#211716] dark:text-[#F5EFE6]">
          Memuat Admin CMS...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
