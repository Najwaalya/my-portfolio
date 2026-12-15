'use client';

import React from 'react';
import {
  Brain,
  Clock,
  Crown,
  MessageSquare,
  RefreshCw,
  Sparkles,
  Target,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { PersonalSkillItem } from '@/lib/types';
import { MaskReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

const PERSONAL_SKILL_ICONS: Record<string, LucideIcon> = {
  message: MessageSquare,
  crown: Crown,
  users: Users,
  clock: Clock,
  brain: Brain,
  refresh: RefreshCw,
  sparkles: Sparkles,
  target: Target,
};

export function PersonalSkillsSection({
  personalSkills,
}: {
  personalSkills: PersonalSkillItem[];
}) {
  if (personalSkills.length === 0) {
    return null;
  }

  return (
    <section
      id="personal-skills"
      className="bg-steel-dotgrid border-y border-[#432f2e]/20 bg-[#6C8EA4] px-4 py-20 transition-colors dark:border-[#6C8EA4]/25 dark:bg-[#261B1A] sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <MaskReveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FAF6F0] dark:text-[#6C8EA4]">
              Soft Skills
            </p>
          </MaskReveal>
          <MaskReveal delay={0.07}>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FAF6F0] dark:text-[#F5EFE6] sm:text-4xl">
              Personal Skills
            </h2>
          </MaskReveal>
          <MaskReveal delay={0.14}>
            <p className="mt-3 text-sm text-[#FAF6F0]/90 dark:text-[#C9BEB2] sm:text-base">
              Interpersonal skills and the way I work within a team.
            </p>
          </MaskReveal>
        </div>

        <StaggerContainer
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.08}
        >
          {personalSkills.map((skill, index) => {
            const Icon = PERSONAL_SKILL_ICONS[skill.icon] ?? Sparkles;
            return (
              <StaggerItem key={skill.id}>
                <article className="h-full rounded-xl border border-[#432f2e]/20 bg-[#FAF6F0] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#58788E] hover:shadow-[0_12px_24px_rgba(67,47,46,0.14)] dark:border-[#6C8EA4]/25 dark:bg-[#2E201F] dark:hover:border-[#6C8EA4]">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#6C8EA4]/15 text-[#6C8EA4] dark:text-[#6C8EA4]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#6C8EA4]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                    {skill.name}
                  </h3>
                  <div
                    className="mt-2.5 h-px w-10 bg-[#6C8EA4]"
                    aria-hidden="true"
                  />
                  <p className="mt-2.5 text-sm leading-relaxed text-[#432f2e]/75 dark:text-[#C9BEB2]">
                    {skill.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
