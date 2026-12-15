'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ fullName }: { fullName: string }) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#432f2e]/15 bg-[#6C8EA4]/95 backdrop-blur-sm transition-colors dark:border-[#6C8EA4]/20 dark:bg-[#1A2633]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-[#211716] dark:text-[#F5EFE6] sm:text-xl"
        >
          {fullName}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#211716]/85 transition-colors hover:text-[#211716] hover:underline hover:underline-offset-4 dark:text-[#C9BEB2] dark:hover:text-[#F5EFE6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <ThemeToggle />
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-lg border border-[#432f2e]/25 bg-[#FAF6F0] p-2 text-[#432f2e] dark:border-[#6C8EA4]/30 dark:bg-[#2E201F] dark:text-[#F5EFE6]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#432f2e]/15 bg-[#6C8EA4] px-4 py-4 dark:border-[#6C8EA4]/20 dark:bg-[#1A2633] md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold uppercase tracking-wider text-[#211716] dark:text-[#F5EFE6]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Scroll Progress Indicator (Top Reading Thread) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#432f2e]/10 dark:bg-[#6C8EA4]/15"
      >
        <motion.div
          style={{ scaleX }}
          className="h-full w-full origin-left bg-[#432f2e] dark:bg-[#6C8EA4]"
        />
      </div>
    </header>
  );
}
