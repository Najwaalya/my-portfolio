'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Sparkles } from 'lucide-react';
import type { ProfileData } from '@/lib/types';
import {
  SparkleClusterSvg,
  WaxSealEnvelopeSvg,
} from '@/components/ScrapbookSvgs';
import { ParallaxSticker } from './MotionPrimitives';

export function HeroSection({ profile }: { profile: ProfileData }) {

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#EFE7DC] px-4 pb-16 pt-12 transition-colors dark:bg-[#211716] sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6C8EA4] bg-[#E3EEF6] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#432f2e] dark:border-[#6C8EA4]/40 dark:bg-[#2E201F] dark:text-[#6C8EA4]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{profile.availability_status}</span>
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#432f2e]/70 dark:text-[#C9BEB2]">
            {profile.major} &bull; {profile.university}
          </p>

          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#432f2e] dark:text-[#F5EFE6] sm:text-5xl lg:text-[3.35rem]">
            {profile.headline.split(' ').slice(0, -2).join(' ')}{' '}
            <span className="italic font-normal text-[#432f2e] dark:text-[#6C8EA4]">
              {profile.headline.split(' ').slice(-2).join(' ')}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#432f2e]/85 dark:text-[#C9BEB2] sm:text-lg">
            {profile.hero_bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#432f2e] bg-[#432f2e] px-6 py-3 text-sm font-semibold text-[#FAF6F0] transition hover:-translate-y-0.5 hover:bg-[#322221] dark:border-[#6C8EA4] dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#B6CFE2]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>

            {profile.cv_url ? (
              <a
                href={profile.cv_url}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#432f2e] bg-transparent px-6 py-3 text-sm font-semibold text-[#432f2e] transition hover:-translate-y-0.5 hover:bg-[#E3EEF6] dark:border-[#6C8EA4]/60 dark:text-[#F5EFE6] dark:hover:bg-[#2E201F]"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            ) : null}
          </div>
        </motion.div>

        {/* Right Column: Scrapbook Portrait + Parallax Wax Seal Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 180,
            damping: 22,
            delay: 0.1,
          }}
          className="relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-5"
        >
          {/* Decorative Blue backdrop shapes */}
          <div
            className="absolute -right-3 -top-3 h-28 w-28 rounded-full bg-[#E3EEF6] blur-[1px] dark:bg-[#1A2633]"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-5 left-2 h-24 w-40 -rotate-3 rounded-xl bg-[#6C8EA4]/60 dark:bg-[#6C8EA4]/25"
            aria-hidden="true"
          />

          {/* Tilted Envelope with Blue Wax Seal + Parallax */}
          <ParallaxSticker
            offset={24}
            className="absolute -left-5 top-4 z-20 sm:-left-8 sm:top-6"
          >
            <motion.div
              animate={{ rotate: [-8, -5, -8] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <WaxSealEnvelopeSvg
                className="h-24 w-28 drop-shadow-md sm:h-28 sm:w-32"
                sealColor="#6C8EA4"
              />
            </motion.div>
          </ParallaxSticker>

          {/* Sparkle stars accent top right + Parallax */}
          <ParallaxSticker
            offset={-16}
            className="absolute -right-2 -top-5 z-20 rotate-12"
          >
            <SparkleClusterSvg className="h-12 w-14" />
          </ParallaxSticker>

          {/* Framed Photo */}
          <div className="scrapbook-shadow relative z-10 rotate-[2deg] rounded-xl border border-[#432f2e]/25 bg-[#FAF6F0] p-3 pb-6 dark:border-[#6C8EA4]/40 dark:bg-[#2E201F]">
            <div className="relative aspect-[4/5] w-64 overflow-hidden rounded-lg border border-[#432f2e]/20 bg-[#E8EEF2] dark:border-[#4A3634] dark:bg-[#1A2633] sm:w-72">
              <img
                src={profile.avatar_url || '/images/avatar-placeholder.svg'}
                alt={profile.full_name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1">
              <span className="font-hand text-2xl text-[#432f2e] dark:text-[#F5EFE6]">
                {profile.full_name}
              </span>
              <span className="rounded-full border border-[#6C8EA4] bg-[#E3EEF6] px-2.5 py-0.5 text-[11px] font-semibold text-[#432f2e] dark:border-[#6C8EA4]/40 dark:bg-[#1A2633] dark:text-[#6C8EA4]">
                {profile.student_id_code}
              </span>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
