'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import type { ProfileData } from '@/lib/types';
import {
  PaperclipSvg,
  SparkleClusterSvg,
  WaxSealEnvelopeSvg,
} from '@/components/ScrapbookSvgs';
import { MarqueeDivider } from './MarqueeDivider';
import {
  MaskReveal,
  ParallaxSticker,
  StaggerContainer,
  StaggerItem,
  useIsInteractiveDesktop,
} from './MotionPrimitives';

export function AboutStudentIdSection({ profile }: { profile: ProfileData }) {
  const storyParagraphs = profile.about_story
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const isDesktopInteractive = useIsInteractiveDesktop();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawSheenX = useMotionValue(50);
  const rawSheenY = useMotionValue(50);
  const rawSheenOpacity = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const sheenX = useSpring(rawSheenX, springConfig);
  const sheenY = useSpring(rawSheenY, springConfig);
  const sheenOpacity = useSpring(rawSheenOpacity, { stiffness: 180, damping: 26 });

  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.36), rgba(155, 186, 209, 0.14) 38%, transparent 72%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!isDesktopInteractive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    // Max 6deg tilt around X and Y axes
    rawRotateY.set((px - 0.5) * 12);
    rawRotateX.set((0.5 - py) * 12);
    rawSheenX.set(px * 100);
    rawSheenY.set(py * 100);
    rawSheenOpacity.set(1);
  }

  function handleMouseLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawSheenOpacity.set(0);
  }

  return (
    <section id="about" className="relative">
      {/* Top Band: Blue Pattern + 3D Tilt Student Index Card with Parallax Paperclip */}
      <div className="bg-blue-pattern px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ type: 'spring', stiffness: 190, damping: 24 }}
          className="relative mx-auto max-w-3xl"
          style={{ perspective: 1100 }}
        >
          {/* Parallax Paperclip SVG */}
          <ParallaxSticker
            offset={-18}
            className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 rotate-[8deg]"
          >
            <PaperclipSvg className="h-20 w-10 drop-shadow-sm" />
          </ParallaxSticker>

          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={
              isDesktopInteractive
                ? {
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                  }
                : undefined
            }
            className="bg-index-card-lines scrapbook-shadow relative overflow-hidden rounded-2xl border border-[#432f2e]/25 px-6 pb-8 pt-10 dark:border-[#6C8EA4]/40 sm:px-10 sm:pt-12"
          >
            {/* Dynamic laminated surface sheen */}
            {isDesktopInteractive && (
              <motion.div
                aria-hidden="true"
                style={{
                  background: sheenBackground,
                  opacity: sheenOpacity,
                }}
                className="pointer-events-none absolute inset-0 z-20"
              />
            )}

            {/* Top metadata row */}
            <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#432f2e]/20 pb-3 dark:border-[#6C8EA4]/20">
              <MaskReveal>
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#432f2e]/70 dark:text-[#C9BEB2]">
                  QUICK STUDENT ID CARD
                </span>
              </MaskReveal>
              <span className="rounded-full border border-[#6C8EA4] bg-[#E3EEF6] px-3 py-0.5 text-xs font-semibold text-[#432f2e] dark:border-[#6C8EA4]/40 dark:bg-[#1A2633] dark:text-[#6C8EA4]">
                ID: {profile.student_id_code}
              </span>
            </div>

            <div className="relative z-10 grid items-center gap-8 sm:grid-cols-12">
              {/* Ruled fields with Stagger Reveal */}
              <StaggerContainer className="space-y-4 sm:col-span-8" staggerDelay={0.07}>
                <StaggerItem>
                  <div className="flex flex-col border-b border-[#432f2e]/20 pb-1.5 dark:border-[#6C8EA4]/20 sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="w-36 shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#432f2e]/65 dark:text-[#C9BEB2]">
                      Name:
                    </span>
                    <span className="font-hand text-2xl font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                      {profile.full_name}
                    </span>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="flex flex-col border-b border-[#432f2e]/20 pb-1.5 dark:border-[#6C8EA4]/20 sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="w-36 shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#432f2e]/65 dark:text-[#C9BEB2]">
                      Major / University:
                    </span>
                    <span className="font-hand text-2xl text-[#432f2e] dark:text-[#F5EFE6]">
                      {profile.major} — {profile.university}
                    </span>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="flex flex-col border-b border-[#432f2e]/20 pb-1.5 dark:border-[#6C8EA4]/20 sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="w-36 shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#432f2e]/65 dark:text-[#C9BEB2]">
                      Specialization:
                    </span>
                    <span className="font-hand text-2xl text-[#432f2e] dark:text-[#F5EFE6]">
                      {profile.specialization}
                    </span>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="flex flex-col border-b border-[#432f2e]/20 pb-1.5 dark:border-[#6C8EA4]/20 sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="w-36 shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#432f2e]/65 dark:text-[#C9BEB2]">
                      GPA:
                    </span>
                    <span className="font-hand text-xl font-semibold text-[#432f2e] dark:text-[#6C8EA4]">
                      {profile.ipk || '—'}
                    </span>
                  </div>
                </StaggerItem>
              </StaggerContainer>

              {/* Small ID Photo */}
              <div className="relative mx-auto sm:col-span-4">
                <div className="relative h-44 w-36 overflow-hidden rounded-xl border-2 border-[#432f2e] bg-[#E3EEF6] shadow-sm dark:border-[#6C8EA4]/40 dark:bg-[#1A2633]">
                  <img
                    src={profile.avatar_url || '/images/avatar-placeholder.svg'}
                    alt={`ID ${profile.full_name}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee separator */}
      <MarqueeDivider
        variant="blue"
        items={[
          profile.specialization,
          profile.university,
          'Clean Architecture',
          'Full-Stack Engineering',
        ]}
      />

      {/* Bottom Band: Soft Blue Vertical Stripes + About Me */}
      <div className="bg-butter-stripes px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-12">
          {/* Left: Photo & Parallax Envelope Sticker */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ type: 'spring', stiffness: 190, damping: 24 }}
            className="relative mx-auto w-full max-w-xs lg:col-span-5"
          >
            <div className="scrapbook-shadow relative -rotate-2 rounded-xl border border-[#432f2e]/25 bg-[#FAF6F0] p-3 pb-5 dark:border-[#6C8EA4]/40 dark:bg-[#2E201F]">
              <div className="aspect-[4/4.3] w-full overflow-hidden rounded-lg border border-[#432f2e]/20 bg-[#E3EEF6]/60 dark:border-[#4A3634] dark:bg-[#1A2633]">
                <img
                  src={
                    profile.secondary_photo_url ||
                    profile.avatar_url ||
                    '/images/about-placeholder.svg'
                  }
                  alt={`About ${profile.full_name}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-center font-hand text-xl text-[#432f2e] dark:text-[#F5EFE6]">
                {profile.university}
              </p>
            </div>

            <ParallaxSticker
              offset={24}
              className="absolute -bottom-8 -right-4 rotate-[7deg]"
            >
              <WaxSealEnvelopeSvg
                className="h-24 w-32 drop-shadow-md"
                sealColor="#6C8EA4"
              />
            </ParallaxSticker>
          </motion.div>

          {/* Right: Editorial About Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ type: 'spring', stiffness: 190, damping: 24 }}
            className="relative lg:col-span-7"
          >
            <div className="scrapbook-shadow relative rounded-2xl border border-[#432f2e]/25 bg-[#FAF6F0] p-7 dark:border-[#6C8EA4]/40 dark:bg-[#2E201F] sm:p-10">
              <ParallaxSticker
                offset={-16}
                className="absolute -right-4 -top-5 rotate-12"
              >
                <SparkleClusterSvg className="h-12 w-14" />
              </ParallaxSticker>

              <MaskReveal>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#432f2e]/65 dark:text-[#6C8EA4]">
                  ABOUT ME
                </p>
              </MaskReveal>
              <MaskReveal delay={0.08}>
                <h2 className="mt-1 font-serif text-3xl font-semibold text-[#432f2e] dark:text-[#F5EFE6] sm:text-4xl">
                  {profile.about_title}
                </h2>
              </MaskReveal>

              <StaggerContainer className="mt-5 space-y-4 text-sm leading-relaxed text-[#432f2e]/85 dark:text-[#C9BEB2] sm:text-base" staggerDelay={0.1}>
                {storyParagraphs.map((paragraph, idx) => (
                  <StaggerItem key={idx}>
                    <p>{paragraph}</p>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#432f2e]/15 pt-5 dark:border-[#4A3634]">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#432f2e]/55 dark:text-[#C9BEB2]">
                    Signature
                  </span>
                  <span className="font-hand text-3xl font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                    {profile.nickname || profile.full_name}
                  </span>
                </div>

                {profile.certification_url && (
                  <a
                    href={profile.certification_url}
                    target={
                      profile.certification_url.startsWith('#')
                        ? undefined
                        : '_blank'
                    }
                    rel={
                      profile.certification_url.startsWith('#')
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[#432f2e] bg-[#6C8EA4] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] transition hover:-translate-y-0.5 hover:bg-[#58788E] dark:border-[#6C8EA4] dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#58788E] dark:hover:text-[#FAF6F0]"
                  >
                    <Award className="h-4 w-4" />
                    {profile.certification_label || 'View Certifications'}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
