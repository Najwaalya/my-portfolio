'use client';

import React, { useRef, useSyncExternalStore } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const DESKTOP_INTERACTIVE_QUERY =
  '(hover: hover) and (pointer: fine) and (min-width: 768px)';

function subscribeDesktopMedia(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia(DESKTOP_INTERACTIVE_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getDesktopMediaSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(DESKTOP_INTERACTIVE_QUERY).matches;
}

export function useIsInteractiveDesktop() {
  return useSyncExternalStore(
    subscribeDesktopMedia,
    getDesktopMediaSnapshot,
    () => false
  );
}

export function MaskReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        variants={{
          hidden: { y: '100%', opacity: 0 },
          visible: {
            y: '0%',
            opacity: 1,
            transition: {
              duration: 0.6,
              delay,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.09,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={
        prefersReduced
          ? {
              hidden: { opacity: 1, y: 0 },
              visible: { opacity: 1, y: 0 },
            }
          : {
              hidden: { opacity: 0, y: 24, scale: 0.97 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  type: 'spring',
                  stiffness: 210,
                  damping: 22,
                  mass: 0.85,
                },
              },
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxSticker({
  children,
  offset = 20,
  className = '',
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const isDesktop = useIsInteractiveDesktop();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.4,
  });

  const effectiveOffset = prefersReduced || !isDesktop ? 0 : offset;
  const y = useTransform(
    smoothProgress,
    [0, 1],
    [-effectiveOffset, effectiveOffset]
  );

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
