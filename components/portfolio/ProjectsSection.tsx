'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import type { FolderColor, ProjectItem } from '@/lib/types';
import { GithubIconSvg, SparkleClusterSvg } from '@/components/ScrapbookSvgs';
import {
  MaskReveal,
  StaggerContainer,
  StaggerItem,
  useIsInteractiveDesktop,
} from './MotionPrimitives';

const FOLDER_THEMES: Record<
  FolderColor,
  { tab: string; body: string; badge: string }
> = {
  cream: {
    tab: 'bg-[#E5DCCF] dark:bg-[#3A2928]',
    body: 'bg-[#FAF6F0] dark:bg-[#2E201F]',
    badge: 'bg-[#EFE7DC] dark:bg-[#211716]',
  },
  taupe: {
    tab: 'bg-[#C8B9A8] dark:bg-[#443230]',
    body: 'bg-[#D7C8B8] dark:bg-[#352725]',
    badge: 'bg-[#FAF6F0] dark:bg-[#211716]',
  },
  blue: {
    tab: 'bg-[#89ACC6] dark:bg-[#2B3E50]',
    body: 'bg-[#6C8EA4] dark:bg-[#223140]',
    badge: 'bg-[#FAF6F0] dark:bg-[#1A2633]',
  },
  butter: {
    tab: 'bg-[#A4C2DA] dark:bg-[#32465B]',
    body: 'bg-[#B6CFE2] dark:bg-[#273849]',
    badge: 'bg-[#FAF6F0] dark:bg-[#1A2633]',
  },
};

const previewPullVariants = {
  rest: {
    y: 0,
    rotate: 2,
    boxShadow: '0 6px 14px -4px rgba(67, 47, 46, 0.22)',
  },
  hover: {
    y: -14,
    rotate: -1.5,
    boxShadow: '0 22px 38px -10px rgba(67, 47, 46, 0.36)',
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 20,
    },
  },
};

const folderBodyVariants = {
  rest: {
    y: 0,
  },
  hover: {
    y: -2,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 22,
    },
  },
};

function SafeProjectImage({
  src,
  alt,
  className,
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const trimmedSrc = src?.trim() ?? '';

  if (!trimmedSrc || failed) {
    return null;
  }

  return (
    <img
      src={trimmedSrc}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function getProjectImages(project: ProjectItem): string[] {
  if (project.gallery_images && project.gallery_images.length > 0) {
    return project.gallery_images;
  }
  return project.thumbnail_url?.trim() ? [project.thumbnail_url] : [];
}

function ProjectGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIndex, setFailedIndex] = useState<number | null>(null);
  const mainFailed = failedIndex === activeIndex;

  if (images.length === 0) {
    return null;
  }

  const total = images.length;
  const goTo = (direction: 1 | -1) =>
    setActiveIndex((current) => (current + direction + total) % total);

  return (
    <div className="mt-4">
      <div className="relative overflow-hidden rounded-xl border border-[#432f2e]/25 bg-[#EFE7DC] dark:border-[#4A3634] dark:bg-[#211716]">
        {mainFailed ? (
          <div className="flex h-48 items-center justify-center text-xs font-semibold text-[#432f2e]/60 dark:text-[#C9BEB2]">
            Image unavailable
          </div>
        ) : (
          <img
            key={activeIndex}
            src={images[activeIndex]}
            alt={title}
            className="max-h-72 w-full object-cover"
            onError={() => setFailedIndex(activeIndex)}
          />
        )}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(-1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-[#432f2e]/25 bg-[#FAF6F0]/90 p-1.5 text-[#432f2e] shadow-sm transition hover:bg-[#FAF6F0] dark:border-[#6C8EA4]/40 dark:bg-[#211716]/85 dark:text-[#F5EFE6]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-[#432f2e]/25 bg-[#FAF6F0]/90 p-1.5 text-[#432f2e] shadow-sm transition hover:bg-[#FAF6F0] dark:border-[#6C8EA4]/40 dark:bg-[#211716]/85 dark:text-[#F5EFE6]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="absolute bottom-2 right-2 rounded-full bg-[#211716]/70 px-2 py-0.5 text-[11px] font-semibold text-[#FAF6F0]">
              {activeIndex + 1} / {total}
            </span>
          </>
        )}
      </div>
      {total > 1 && (
        <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1}`}
              aria-current={idx === activeIndex}
              className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition ${
                idx === activeIndex
                  ? 'border-[#58788E] ring-2 ring-[#6C8EA4]/60'
                  : 'border-[#432f2e]/20 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const isInteractiveDesktop = useIsInteractiveDesktop();

  return (
    <section
      id="projects"
      className="bg-[#EFE7DC] px-4 py-20 transition-colors dark:bg-[#211716] sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <MaskReveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#432f2e]/65 dark:text-[#6C8EA4]">
              ARCHIVES &amp; BUILDS
            </p>
          </MaskReveal>
          <MaskReveal delay={0.07}>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#432f2e] dark:text-[#F5EFE6] sm:text-4xl">
              Selected Projects
            </h2>
          </MaskReveal>
          <MaskReveal delay={0.14}>
            <p className="mt-3 text-sm text-[#432f2e]/80 dark:text-[#C9BEB2] sm:text-base">
              Selected archived projects in folder-tab format. Click a card
              to read the full technical case study.
            </p>
          </MaskReveal>
        </div>

        {/* Folder Tabs Grid 2x2 */}
        <StaggerContainer
          className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2"
          staggerDelay={0.1}
        >
          {projects.map((project, index) => {
            const theme =
              FOLDER_THEMES[project.folder_color] ?? FOLDER_THEMES.blue;
            const onSteelBlue = project.folder_color === 'blue';

            return (
              <StaggerItem key={project.id}>
                <motion.article
                  initial="rest"
                  animate="rest"
                  whileHover={isInteractiveDesktop ? 'hover' : undefined}
                  className="group relative pt-14"
                >
                  {/* Peeking Screenshot behind folder with dynamic pull-out */}
                  <motion.div
                    variants={previewPullVariants}
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className="absolute right-6 top-2 z-0 h-40 w-[72%] cursor-pointer overflow-hidden rounded-xl border border-[#432f2e]/25 bg-[#FAF6F0] dark:border-[#6C8EA4]/40 dark:bg-[#2E201F] sm:right-8 sm:h-44"
                  >
                    <SafeProjectImage
                      src={getProjectImages(project)[0]}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>

                  {/* Folder Tab */}
                  <motion.div
                    variants={folderBodyVariants}
                    className="relative z-10 flex items-end"
                  >
                    <div
                      className={`h-8 w-40 rounded-t-xl border-x border-t border-[#432f2e]/25 px-4 pt-1.5 text-[11px] font-bold uppercase tracking-wider text-[#432f2e]/75 dark:border-[#6C8EA4]/40 dark:text-[#C9BEB2] ${theme.tab}`}
                    >
                      File #{String(index + 1).padStart(2, '0')}
                    </div>
                  </motion.div>

                  {/* Folder Body */}
                  <motion.div
                    variants={folderBodyVariants}
                    className={`folder-shadow relative z-10 -mt-[1px] flex min-h-[245px] flex-col justify-between rounded-b-2xl rounded-tr-2xl border border-[#432f2e]/25 p-6 transition-shadow duration-300 group-hover:shadow-2xl dark:border-[#6C8EA4]/40 ${theme.body}`}
                  >
                    <div className="absolute -bottom-3 right-3 opacity-85">
                      <SparkleClusterSvg className="h-9 w-11" />
                    </div>

                    <div>
                      <h3
                        onClick={() => setSelectedProject(project)}
                        className={`cursor-pointer font-serif text-2xl font-semibold ${onSteelBlue ? 'text-[#FAF6F0]' : 'text-[#432f2e]'} underline-offset-4 hover:underline dark:text-[#F5EFE6]`}
                      >
                        {project.title}
                      </h3>
                      <p className={`mt-2.5 text-sm leading-relaxed ${onSteelBlue ? 'text-[#FAF6F0]/90' : 'text-[#432f2e]/85'} dark:text-[#C9BEB2]`}>
                        {project.summary}
                      </p>

                      {project.period?.trim() ? (
                        <p
                          className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold ${onSteelBlue ? 'text-[#FAF6F0]/85' : 'text-[#432f2e]/70'} dark:text-[#C9BEB2]`}
                        >
                          <Calendar className="h-3.5 w-3.5" />
                          {project.period}
                        </p>
                      ) : null}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech_stack.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full border border-[#432f2e]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#432f2e] dark:border-[#6C8EA4]/30 dark:text-[#6C8EA4] ${theme.badge}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#432f2e] px-4 py-2 text-xs font-semibold text-[#FAF6F0] transition hover:bg-[#2f201f] dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#B6CFE2]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Case Study
                      </button>

                      {project.github_url ? (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#432f2e]/40 bg-[#FAF6F0] px-3.5 py-2 text-xs font-semibold text-[#432f2e] transition hover:bg-[#E3EEF6] dark:border-[#6C8EA4]/45 dark:bg-[#211716]/70 dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
                        >
                          <GithubIconSvg className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : null}

                      {project.live_demo_url ? (
                        <a
                          href={project.live_demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#432f2e]/40 bg-[#FAF6F0] px-3.5 py-2 text-xs font-semibold text-[#432f2e] transition hover:bg-[#B6CFE2] dark:border-[#6C8EA4]/45 dark:bg-[#211716]/70 dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      ) : null}
                    </div>
                  </motion.div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#432f2e]/60 p-4 backdrop-blur-xs dark:bg-black/70"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#432f2e]/30 bg-[#FAF6F0] p-6 shadow-2xl dark:border-[#6C8EA4]/45 dark:bg-[#2E201F] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 rounded-full border border-[#432f2e]/25 bg-[#EFE7DC] p-2 text-[#432f2e] transition hover:bg-[#E3EEF6] dark:border-[#6C8EA4]/35 dark:bg-[#211716] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#432f2e]/60 dark:text-[#6C8EA4]">
                CASE STUDY ARCHIVE
              </p>
              <h3 className="mt-1 pr-10 font-serif text-2xl font-semibold text-[#432f2e] dark:text-[#F5EFE6] sm:text-3xl">
                {selectedProject.title}
              </h3>

              {selectedProject.period?.trim() ? (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#432f2e]/20 bg-[#E3EEF6] px-2.5 py-1 text-xs font-semibold text-[#432f2e] dark:border-[#6C8EA4]/40 dark:bg-[#1A2633] dark:text-[#6C8EA4]">
                  <Calendar className="h-3.5 w-3.5" />
                  {selectedProject.period}
                </p>
              ) : null}

              <ProjectGallery
                key={selectedProject.id}
                images={getProjectImages(selectedProject)}
                title={selectedProject.title}
              />

              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProject.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#6C8EA4] bg-[#E3EEF6] px-3 py-1 text-xs font-semibold text-[#432f2e] dark:border-[#6C8EA4]/40 dark:bg-[#1A2633] dark:text-[#6C8EA4]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 space-y-3 rounded-xl border border-[#432f2e]/15 bg-[#EFE7DC]/70 p-5 text-sm leading-relaxed text-[#432f2e]/90 dark:border-[#4A3634] dark:bg-[#211716]/80 dark:text-[#C9BEB2]">
                {(selectedProject.case_study || selectedProject.summary)
                  .split(/\n+/)
                  .map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {selectedProject.github_url && (
                  <a
                    href={selectedProject.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#432f2e] bg-[#432f2e] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] transition hover:bg-[#2f201f] dark:border-[#6C8EA4] dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#58788E] dark:hover:text-[#FAF6F0]"
                  >
                    <GithubIconSvg className="h-4 w-4" />
                    GitHub Repository
                  </a>
                )}
                {selectedProject.live_demo_url && (
                  <a
                    href={selectedProject.live_demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#432f2e] bg-[#6C8EA4] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] transition hover:bg-[#58788E] dark:border-[#6C8EA4]/60 dark:bg-transparent dark:text-[#F5EFE6] dark:hover:bg-[#211716]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
