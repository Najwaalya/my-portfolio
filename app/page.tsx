export const dynamic = "force-dynamic";
export const revalidate = 0;

import React, { Suspense } from 'react';
import { getPortfolioData } from '@/lib/data';
import { Navbar } from '@/components/portfolio/Navbar';
import { HeroSection } from '@/components/portfolio/HeroSection';
import { MarqueeDivider } from '@/components/portfolio/MarqueeDivider';
import { AboutStudentIdSection } from '@/components/portfolio/AboutStudentIdSection';
import { TechStackSection } from '@/components/portfolio/TechStackSection';
import { PersonalSkillsSection } from '@/components/portfolio/PersonalSkillsSection';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { ExperienceSection } from '@/components/portfolio/ExperienceSection';
import { ContactFooterSection } from '@/components/portfolio/ContactFooterSection';

async function PortfolioContent() {
  const { profile, skills, personalSkills, projects, experiences } =
    await getPortfolioData();

  return (
    <>
      <Navbar fullName={profile.full_name} />
      <main>
        <HeroSection profile={profile} />
        <MarqueeDivider
          variant="cream"
          items={[
            'Full-Stack Engineering',
            'Informatics Engineering',
            'TypeScript & Next.js',
            'Applied AI Systems',
            profile.availability_status,
          ]}
        />
        <AboutStudentIdSection profile={profile} />
        <TechStackSection skills={skills} />
        <PersonalSkillsSection personalSkills={personalSkills} />
        <ProjectsSection projects={projects} />
        <ExperienceSection experiences={experiences} />
        <ContactFooterSection profile={profile} />
      </main>
    </>
  );
}

function PortfolioLoadingShell() {
  return (
    <div className="min-h-screen bg-[#EFE7DC] text-[#432f2e] dark:bg-[#211716] dark:text-[#F5EFE6]">
      <div className="h-14 border-b border-[#432f2e]/15 bg-[#6C8EA4] dark:border-[#6C8EA4]/20 dark:bg-[#1A2633]" />
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-7 w-64 animate-pulse rounded-full bg-[#FAF6F0] dark:bg-[#2E201F]" />
            <div className="h-14 w-full animate-pulse rounded-xl bg-[#432f2e]/10 dark:bg-[#6C8EA4]/15" />
            <div className="h-24 w-4/5 animate-pulse rounded-xl bg-[#432f2e]/10 dark:bg-[#6C8EA4]/10" />
          </div>
          <div className="mx-auto h-80 w-64 animate-pulse rounded-xl border-2 border-[#432f2e]/20 bg-[#FAF6F0] dark:border-[#4A3634] dark:bg-[#2E201F] lg:col-span-5" />
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<PortfolioLoadingShell />}>
      <PortfolioContent />
    </Suspense>
  );
}
