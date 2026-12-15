'use client';

import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  Trophy,
  Users,
} from 'lucide-react';
import type { ExperienceCategory, ExperienceItem } from '@/lib/types';
import { PostageStampFrame } from '@/components/ScrapbookSvgs';
import {
  MaskReveal,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';

const CATEGORY_LABELS: Record<ExperienceCategory, string> = {
  Magang: 'Internship',
  'Asisten Praktikum': 'Lab Assistant',
  Organisasi: 'Organization',
  Lomba: 'Competition',
  Sertifikasi: 'Certification',
};

function getExperienceImages(exp: ExperienceItem): string[] {
  if (exp.gallery_images && exp.gallery_images.length > 0) {
    return exp.gallery_images;
  }
  return exp.image_url?.trim() ? [exp.image_url] : [];
}

function ExperiencePhotoSlider({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIndex, setFailedIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return null;
  }

  const total = images.length;
  const activeFailed = failedIndex === activeIndex;
  const goTo = (direction: 1 | -1) =>
    setActiveIndex((current) => (current + direction + total) % total);

  return (
    <div className="group relative aspect-video w-full overflow-hidden rounded">
      {activeFailed ? (
        <div className="flex h-full w-full items-center justify-center bg-[#EFE7DC] text-xs font-semibold text-[#432f2e]/60 dark:bg-[#211716] dark:text-[#C9BEB2]">
          Photo unavailable
        </div>
      ) : (
        <img
          key={activeIndex}
          src={images[activeIndex]}
          alt={alt}
          className="h-full w-full object-cover"
          onError={() => setFailedIndex(activeIndex)}
        />
      )}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(-1)}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-[#432f2e]/25 bg-[#FAF6F0]/90 p-1.5 text-[#432f2e] shadow-sm opacity-0 transition hover:bg-[#FAF6F0] focus-visible:opacity-100 group-hover:opacity-100 dark:border-[#6C8EA4]/40 dark:bg-[#211716]/85 dark:text-[#F5EFE6]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(1)}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-[#432f2e]/25 bg-[#FAF6F0]/90 p-1.5 text-[#432f2e] shadow-sm opacity-0 transition hover:bg-[#FAF6F0] focus-visible:opacity-100 group-hover:opacity-100 dark:border-[#6C8EA4]/40 dark:bg-[#211716]/85 dark:text-[#F5EFE6]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <span className="absolute bottom-2 right-2 rounded-full bg-[#211716]/70 px-2 py-0.5 text-[11px] font-semibold text-[#FAF6F0]">
            {activeIndex + 1} / {total}
          </span>
        </>
      )}
    </div>
  );
}

function getCategoryIcon(category: ExperienceCategory) {
  switch (category) {
    case 'Magang':
      return <Briefcase className="h-3.5 w-3.5" />;
    case 'Asisten Praktikum':
      return <Code2 className="h-3.5 w-3.5" />;
    case 'Organisasi':
      return <Users className="h-3.5 w-3.5" />;
    case 'Lomba':
      return <Trophy className="h-3.5 w-3.5" />;
    default:
      return <Award className="h-3.5 w-3.5" />;
  }
}

export function ExperienceSection({
  experiences,
}: {
  experiences: ExperienceItem[];
}) {
  return (
    <section
      id="experience"
      className="bg-blue-stripes relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <MaskReveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#432f2e]/75 dark:text-[#6C8EA4]">
              EXPERIENCE &amp; ACHIEVEMENTS
            </p>
          </MaskReveal>
          <MaskReveal delay={0.07}>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#432f2e] dark:text-[#F5EFE6] sm:text-4xl">
              Experience &amp; Organizations
            </h2>
          </MaskReveal>
          <MaskReveal delay={0.14}>
            <p className="mt-3 text-sm text-[#432f2e]/85 dark:text-[#C9BEB2] sm:text-base">
              Industry internships, lab practicum assisting, organizational
              leadership, and technology competitions.
            </p>
          </MaskReveal>
        </div>

        <StaggerContainer
          className="mt-14 grid gap-8 md:grid-cols-2"
          staggerDelay={0.1}
        >
          {experiences.map((exp) => {
            const photoImages = getExperienceImages(exp);
            return (
              <StaggerItem key={exp.id} className="h-full">
                <PostageStampFrame className="h-full">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#432f2e]/25 bg-[#6C8EA4] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FAF6F0] dark:border-[#6C8EA4]/40 dark:bg-[#1A2633] dark:text-[#6C8EA4]">
                          {getCategoryIcon(exp.category)}
                          {CATEGORY_LABELS[exp.category] ?? exp.category}
                        </span>

                        <span className="font-hand text-xl font-semibold text-[#432f2e]/80 dark:text-[#C9BEB2]">
                          {exp.period}
                        </span>
                      </div>

                      {photoImages.length > 0 ? (
                        <div className="mt-4 overflow-hidden rounded-lg border border-[#432f2e]/20 bg-[#EFE7DC] p-1.5 shadow-xs dark:border-[#6C8EA4]/25 dark:bg-[#211716]">
                          <ExperiencePhotoSlider
                            images={photoImages}
                            alt={`Documentation of ${exp.role} at ${exp.organization}`}
                          />
                        </div>
                      ) : null}

                      <h3 className="mt-4 font-serif text-xl font-semibold text-[#432f2e] dark:text-[#F5EFE6] sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[#432f2e]/65 dark:text-[#6C8EA4]">
                        {exp.organization}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#432f2e]/85 dark:text-[#C9BEB2]">
                        {exp.description}
                      </p>
                    </div>

                    {exp.highlight_badge ? (
                      <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#432f2e]/25 pt-3 dark:border-[#4A3634]">
                        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#432f2e]/55 dark:text-[#C9BEB2]/80">
                          Stamp Highlight
                        </span>
                        <span className="rounded-md border border-[#6C8EA4] bg-[#E3EEF6] px-2.5 py-0.5 text-xs font-bold text-[#432f2e] dark:border-[#6C8EA4]/40 dark:bg-[#6C8EA4] dark:text-[#211716]">
                          {exp.highlight_badge}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </PostageStampFrame>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
