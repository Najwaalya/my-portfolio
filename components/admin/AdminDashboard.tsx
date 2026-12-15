'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Award,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderKanban,
  HeartHandshake,
  IdCard,
  Inbox,
  LogOut,
  UserCircle2,
  AlertCircle,
} from 'lucide-react';
import type {
  ExperienceItem,
  MessageItem,
  PersonalSkillItem,
  ProfileData,
  ProjectItem,
  SkillItem,
} from '@/lib/types';
import { createClient } from '@/lib/supabase/client';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProfileAndAboutTab } from './ProfileAndAboutTab';
import { TechStackTab } from './TechStackTab';
import { ProjectsTab } from './ProjectsTab';
import { PersonalSkillsTab } from './PersonalSkillsTab';
import { ExperiencesTab } from './ExperiencesTab';
import { InboxTab } from './InboxTab';

type TabKey =
  | 'profile'
  | 'about'
  | 'skills'
  | 'personalSkills'
  | 'projects'
  | 'experiences'
  | 'inbox';

export function AdminDashboard({
  userEmail,
  initialProfile,
  initialSkills,
  initialPersonalSkills,
  initialProjects,
  initialExperiences,
  initialMessages,
}: {
  userEmail: string;
  initialProfile: ProfileData;
  initialSkills: SkillItem[];
  initialPersonalSkills: PersonalSkillItem[];
  initialProjects: ProjectItem[];
  initialExperiences: ExperienceItem[];
  initialMessages: MessageItem[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [profile, setProfile] = useState<ProfileData>(initialProfile);
  const [skills, setSkills] = useState<SkillItem[]>(initialSkills);
  const [personalSkills, setPersonalSkills] =
    useState<PersonalSkillItem[]>(initialPersonalSkills);
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [experiences, setExperiences] =
    useState<ExperienceItem[]>(initialExperiences);
  const [messages, setMessages] = useState<MessageItem[]>(initialMessages);
  const [notice, setNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const unreadCount = messages.filter((m) => !m.is_read).length;

  function notify(type: 'success' | 'error', text: string) {
    setNotice({ type, text });
    setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  }

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
    window.location.href = '/login';
  }

  const navItems: {
    key: TabKey;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    {
      key: 'profile',
      label: 'Profile & Hero',
      icon: <UserCircle2 className="h-4 w-4" />,
    },
    {
      key: 'about',
      label: 'About & Student ID',
      icon: <IdCard className="h-4 w-4" />,
    },
    {
      key: 'skills',
      label: 'Tech Stack Manager',
      icon: <Code2 className="h-4 w-4" />,
      badge: skills.length,
    },
    {
      key: 'personalSkills',
      label: 'Personal Skills',
      icon: <HeartHandshake className="h-4 w-4" />,
      badge: personalSkills.length,
    },
    {
      key: 'projects',
      label: 'Projects Manager',
      icon: <FolderKanban className="h-4 w-4" />,
      badge: projects.length,
    },
    {
      key: 'experiences',
      label: 'Experience Manager',
      icon: <Award className="h-4 w-4" />,
      badge: experiences.length,
    },
    {
      key: 'inbox',
      label: 'Inbox Pesan',
      icon: <Inbox className="h-4 w-4" />,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
  ];

  const activeTitle =
    navItems.find((item) => item.key === activeTab)?.label ?? 'Dashboard';

  return (
    <div className="min-h-screen bg-[#EFE7DC] text-[#432f2e] transition-colors dark:bg-[#211716] dark:text-[#F5EFE6]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#432f2e]/15 bg-[#6C8EA4] px-4 py-3 dark:border-[#6C8EA4]/20 dark:bg-[#1A2633] sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#211716]/80 dark:text-[#6C8EA4]">
              PORTFOLIO CMS DASHBOARD
            </p>
            <h1 className="font-serif text-xl font-semibold text-[#211716] dark:text-[#F5EFE6]">
              {profile.full_name}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <ThemeToggle />
            <span className="hidden rounded-full bg-[#FAF6F0]/90 px-3 py-1 text-xs font-medium text-[#432f2e] dark:bg-[#2E201F] dark:text-[#C9BEB2] sm:inline-block">
              {userEmail}
            </span>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#432f2e]/40 bg-[#FAF6F0] px-4 py-1.5 text-xs font-semibold text-[#432f2e] transition hover:bg-[#E3EEF6] dark:border-[#6C8EA4]/40 dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
            >
              Lihat Website
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#432f2e] px-4 py-1.5 text-xs font-semibold text-[#FAF6F0] transition hover:bg-[#2d1f1e] dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#B6CFE2]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav className="scrapbook-shadow sticky top-24 space-y-1.5 rounded-2xl border border-[#432f2e]/25 bg-[#FAF6F0] p-3 dark:border-[#6C8EA4]/35 dark:bg-[#2E201F]">
            {navItems.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                    active
                      ? 'bg-[#432f2e] text-[#FAF6F0] dark:bg-[#6C8EA4] dark:text-[#211716]'
                      : 'text-[#432f2e] hover:bg-[#E3EEF6] dark:text-[#C9BEB2] dark:hover:bg-[#211716]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active
                          ? 'bg-[#6C8EA4] text-[#FAF6F0] dark:bg-[#211716] dark:text-[#6C8EA4]'
                          : 'bg-[#E3EEF6] text-[#432f2e] dark:bg-[#1A2633] dark:text-[#6C8EA4]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Panel */}
        <main className="lg:col-span-9">
          <div className="scrapbook-shadow rounded-2xl border border-[#432f2e]/25 bg-[#FAF6F0] p-6 dark:border-[#6C8EA4]/35 dark:bg-[#2E201F] sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#432f2e]/15 pb-4 dark:border-[#4A3634]">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                  {activeTitle}
                </h2>
                <p className="mt-0.5 text-xs text-[#432f2e]/65 dark:text-[#C9BEB2]">
                  Semua perubahan tersimpan langsung ke Supabase PostgreSQL &amp;
                  Storage.
                </p>
              </div>
            </div>

            {notice && (
              <div
                className={`mb-6 flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold ${
                  notice.type === 'success'
                    ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-rose-700/30 bg-rose-50 text-rose-900 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200'
                }`}
              >
                {notice.type === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{notice.text}</span>
              </div>
            )}

            {activeTab === 'profile' && (
              <ProfileAndAboutTab
                key="profile-form"
                mode="profile"
                profile={profile}
                onUpdated={setProfile}
                onNotify={notify}
              />
            )}

            {activeTab === 'about' && (
              <ProfileAndAboutTab
                key="about-form"
                mode="about"
                profile={profile}
                onUpdated={setProfile}
                onNotify={notify}
              />
            )}

            {activeTab === 'skills' && (
              <TechStackTab
                skills={skills}
                onChange={setSkills}
                onNotify={notify}
              />
            )}

            {activeTab === 'personalSkills' && (
              <PersonalSkillsTab
                personalSkills={personalSkills}
                onChange={setPersonalSkills}
                onNotify={notify}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsTab
                projects={projects}
                onChange={setProjects}
                onNotify={notify}
              />
            )}

            {activeTab === 'experiences' && (
              <ExperiencesTab
                experiences={experiences}
                onChange={setExperiences}
                onNotify={notify}
              />
            )}

            {activeTab === 'inbox' && (
              <InboxTab
                messages={messages}
                onChange={setMessages}
                onNotify={notify}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
