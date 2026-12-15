'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { SkillCategory, SkillItem } from '@/lib/types';
import { StickyNoteDoodle } from '@/components/ScrapbookSvgs';
import {
  MaskReveal,
  StaggerContainer,
  StaggerItem,
  useIsInteractiveDesktop,
} from './MotionPrimitives';

const CATEGORY_CARDS: {
  category: SkillCategory;
  bgClass: string;
  rotationClass: string;
  baseRotate: number;
  doodle: 'laptop' | 'server' | 'spark' | 'terminal';
  subtitle: string;
}[] = [
  {
    category: 'Frontend & Mobile',
    bgClass: 'bg-[#FAF6F0] dark:bg-[#2E201F]',
    rotationClass: '-rotate-2',
    baseRotate: -2,
    doodle: 'laptop',
    subtitle: 'UI Engineering & Interactivity',
  },
  {
    category: 'Backend & API',
    bgClass: 'bg-[#6C8EA4] dark:bg-[#223242]',
    rotationClass: 'rotate-2',
    baseRotate: 2,
    doodle: 'server',
    subtitle: 'Databases, Auth & Services',
  },
  {
    category: 'Data & AI',
    bgClass: 'bg-[#B6CFE2] dark:bg-[#283B4E]',
    rotationClass: '-rotate-1',
    baseRotate: -1,
    doodle: 'spark',
    subtitle: 'Machine Learning & Analytics',
  },
  {
    category: 'DevOps & Tools',
    bgClass: 'bg-[#EDE6DC] dark:bg-[#352725]',
    rotationClass: 'rotate-2',
    baseRotate: 2,
    doodle: 'terminal',
    subtitle: 'CI/CD, Containers & Workflow',
  },
];

export function TechStackSection({ skills }: { skills: SkillItem[] }) {
  const isInteractiveDesktop = useIsInteractiveDesktop();

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#432f2e] px-4 py-20 text-[#FAF6F0] transition-colors dark:bg-[#1A2633] sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <MaskReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6C8EA4]">
              TECH STACK &amp; CORE SKILLS
            </p>
          </MaskReveal>
          <MaskReveal delay={0.07}>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FAF6F0] dark:text-[#F5EFE6] sm:text-4xl">
              Tech Stack &amp; Core Skills
            </h2>
          </MaskReveal>
          <MaskReveal delay={0.14}>
            <p className="mt-3 text-sm text-[#FAF6F0]/80 dark:text-[#C9BEB2] sm:text-base">
              Four pillars of technical expertise I keep sharpening through
              campus projects, practicum assisting, and internship experience.
            </p>
          </MaskReveal>
          {isInteractiveDesktop && (
            <p className="mt-2 font-hand text-lg text-[#B6CFE2]/90">
              *try dragging &amp; sliding the sticky notes!
            </p>
          )}
        </div>

        <StaggerContainer
          className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
          staggerDelay={0.09}
        >
          {CATEGORY_CARDS.map((card, index) => {
            const categorySkills = skills.filter(
              (s) => s.category === card.category
            );
            const onSteelBlue = card.bgClass.includes('6C8EA4');

            return (
              <StaggerItem key={card.category} className="h-full">
                <motion.article
                  drag={isInteractiveDesktop}
                  dragConstraints={{ top: -22, left: -22, right: 22, bottom: 22 }}
                  dragElastic={0.35}
                  dragSnapToOrigin
                  dragTransition={{ bounceStiffness: 320, bounceDamping: 20 }}
                  whileHover={
                    isInteractiveDesktop
                      ? { y: -6, rotate: 0, scale: 1.015 }
                      : undefined
                  }
                  whileDrag={
                    isInteractiveDesktop
                      ? {
                          scale: 1.05,
                          rotate: 0,
                          zIndex: 30,
                          boxShadow: '0 24px 44px -12px rgba(0, 0, 0, 0.45)',
                        }
                      : undefined
                  }
                  style={{ rotate: card.baseRotate }}
                  className={`relative h-full select-none rounded-xl border-2 border-[#432f2e] p-6 text-[#432f2e] shadow-xl dark:border-[#6C8EA4]/35 dark:text-[#F5EFE6] ${
                    card.bgClass
                  } ${
                    isInteractiveDesktop ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                >
                  {/* Sticky tape accent */}
                  <div
                    className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rounded-sm border border-[#432f2e]/20 bg-[#E3EEF6]/85 backdrop-blur-xs dark:border-[#6C8EA4]/40 dark:bg-[#6C8EA4]/30"
                    aria-hidden="true"
                  />

                  <div className="mb-4 flex items-center justify-between">
                    <StickyNoteDoodle
                      variant={card.doodle}
                      className="h-11 w-11"
                    />
                    <span className={`font-hand text-lg ${onSteelBlue ? 'text-[#FAF6F0]/85' : 'text-[#432f2e]/70'} dark:text-[#C9BEB2]`}>
                      #{index + 1}
                    </span>
                  </div>

                  <h3 className={`font-serif text-xl font-bold ${onSteelBlue ? 'text-[#FAF6F0]' : 'text-[#432f2e]'} dark:text-[#F5EFE6]`}>
                    {card.category}
                  </h3>
                  <p className={`mt-0.5 text-xs font-medium ${onSteelBlue ? 'text-[#FAF6F0]/85' : 'text-[#432f2e]/70'} dark:text-[#C9BEB2]`}>
                    {card.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#432f2e]/15 pt-4 dark:border-[#6C8EA4]/20">
                    {categorySkills.length === 0 ? (
                      <li className={`text-xs italic ${onSteelBlue ? 'text-[#FAF6F0]/80' : 'text-[#432f2e]/60'} dark:text-[#C9BEB2]`}>
                        No skills in this category yet.
                      </li>
                    ) : (
                      categorySkills.map((skill) => (
                        <li
                          key={skill.id}
                          className="flex items-center justify-between gap-2 rounded-lg border border-[#432f2e]/15 bg-[#EFE7DC]/75 px-3 py-1.5 text-xs font-semibold text-[#432f2e] dark:border-[#6C8EA4]/20 dark:bg-[#211716]/65 dark:text-[#F5EFE6]"
                        >
                          <span>{skill.name}</span>
                          <span className="rounded bg-[#432f2e]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#432f2e]/80 dark:bg-[#6C8EA4]/20 dark:text-[#6C8EA4]">
                            {skill.proficiency}
                          </span>
                        </li>
                      ))
                    )}
                  </ul>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
