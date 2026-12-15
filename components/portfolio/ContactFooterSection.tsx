'use client';

import React, { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import type { ProfileData } from '@/lib/types';
import { saveContactMessageCopy } from '@/app/actions/contact';
import {
  GithubIconSvg,
  LinkedinIconSvg,
  SparkleClusterSvg,
  WaxSealEnvelopeSvg,
} from '@/components/ScrapbookSvgs';
import { MaskReveal, ParallaxSticker } from './MotionPrimitives';

export function ContactFooterSection({ profile }: { profile: ProfileData }) {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const sender_name = String(formData.get('sender_name') ?? '').trim();
    const sender_email = String(formData.get('sender_email') ?? '').trim();
    const subject = String(formData.get('subject') ?? '').trim();
    const body = String(formData.get('body') ?? '').trim();

    if (!sender_name || !sender_email || !body) {
      setStatus({
        success: false,
        message: 'Please complete your name, email, and message.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(sender_email)) {
      setStatus({
        success: false,
        message: 'Please enter a valid email address.',
      });
      return;
    }

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? '';
    if (!accessKey) {
      setStatus({
        success: false,
        message:
          'Web3Forms is not configured yet. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to .env.local.',
      });
      return;
    }

    const cleanSubject = subject || 'New message from a portfolio visitor';

    setIsSending(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio] ${cleanSubject}`,
          from_name: sender_name,
          name: sender_name,
          email: sender_email,
          replyto: sender_email,
          message: body,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        setStatus({
          success: false,
          message:
            result.message ||
            'Failed to send your message. Please try again in a moment.',
        });
        return;
      }

      // Save a copy of the message to the Supabase messages table in the background (optional)
      void saveContactMessageCopy({
        sender_name,
        sender_email,
        subject: cleanSubject,
        body,
      });

      form.reset();
      setStatus({
        success: true,
        message:
          'Thank you! Your message has been sent — I will get back to you soon.',
      });
    } catch {
      setStatus({
        success: false,
        message:
          'A network error occurred while sending your message. Please try again.',
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <section
        id="contact"
        className="bg-[#6C8EA4] px-4 py-20 transition-colors dark:bg-[#1E2B36] sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-12">
          {/* Left Invite Info */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <SparkleClusterSvg
                className="h-10 w-12"
                primaryFill="#EFE7DC"
                secondaryFill="#EFE7DC"
              />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FAF6F0] dark:text-[#6C8EA4]">
                CONTACT
              </span>
            </div>

            <MaskReveal>
              <h2 className="font-serif text-3xl font-semibold text-[#FAF6F0] dark:text-[#F5EFE6] sm:text-4xl">
                Get in Touch
              </h2>
            </MaskReveal>

            <p className="mt-4 text-sm leading-relaxed text-[#FAF6F0]/90 dark:text-[#C9BEB2] sm:text-base">
              Open to Software Engineer internship opportunities, full-stack
              freelance projects, and Informatics Engineering research
              discussions. Your message goes straight to my inbox — I
              usually reply within a day.
            </p>

            <div className="mt-7 space-y-3">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 rounded-xl border border-[#432f2e]/25 bg-[#FAF6F0] px-4 py-3 text-sm font-semibold text-[#432f2e] transition hover:bg-[#E3EEF6] dark:border-[#6C8EA4]/30 dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#3A2928]"
                >
                  <Mail className="h-4 w-4 shrink-0 dark:text-[#6C8EA4]" />
                  <span className="truncate">{profile.email}</span>
                </a>
              )}

              <div className="flex flex-wrap gap-3">
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#432f2e]/40 bg-[#FAF6F0] px-4 py-2 text-xs font-semibold text-[#432f2e] transition hover:bg-[#6C8EA4] hover:text-[#FAF6F0] dark:border-[#6C8EA4]/45 dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
                  >
                    <GithubIconSvg className="h-4 w-4" />
                    GitHub
                  </a>
                )}

                {profile.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#432f2e]/40 bg-[#FAF6F0] px-4 py-2 text-xs font-semibold text-[#432f2e] transition hover:bg-[#6C8EA4] hover:text-[#FAF6F0] dark:border-[#6C8EA4]/45 dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
                  >
                    <LinkedinIconSvg className="h-4 w-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Contact Form Card */}
          <div className="relative lg:col-span-7">
            <ParallaxSticker
              offset={20}
              className="pointer-events-none absolute -right-4 -top-8 hidden rotate-12 sm:block"
            >
              <WaxSealEnvelopeSvg
                className="h-24 w-28 drop-shadow-md"
                sealColor="#6C8EA4"
              />
            </ParallaxSticker>

            <form
              onSubmit={handleSubmit}
              className="scrapbook-shadow rounded-2xl border border-[#432f2e]/25 bg-[#FAF6F0] p-6 dark:border-[#6C8EA4]/40 dark:bg-[#2E201F] sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sender_name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#432f2e] dark:text-[#F5EFE6]"
                  >
                    Full Name
                  </label>
                  <input
                    id="sender_name"
                    name="sender_name"
                    type="text"
                    required
                    placeholder="e.g. Rina Putri"
                    className="w-full rounded-xl border border-[#432f2e]/25 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#432f2e] outline-none transition focus:border-[#432f2e] focus:ring-2 focus:ring-[#6C8EA4] dark:border-[#4A3634] dark:bg-[#211716] dark:text-[#F5EFE6] dark:placeholder-[#C9BEB2]/50 dark:focus:border-[#6C8EA4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sender_email"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#432f2e] dark:text-[#F5EFE6]"
                  >
                    Email Address
                  </label>
                  <input
                    id="sender_email"
                    name="sender_email"
                    type="email"
                    required
                    placeholder="rina@company.com"
                    className="w-full rounded-xl border border-[#432f2e]/25 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#432f2e] outline-none transition focus:border-[#432f2e] focus:ring-2 focus:ring-[#6C8EA4] dark:border-[#4A3634] dark:bg-[#211716] dark:text-[#F5EFE6] dark:placeholder-[#C9BEB2]/50 dark:focus:border-[#6C8EA4]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#432f2e] dark:text-[#F5EFE6]"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="w-full rounded-xl border border-[#432f2e]/30 bg-white px-3.5 py-2.5 text-sm text-[#432f2e] outline-none transition focus:border-[#432f2e] focus:ring-2 focus:ring-[#6C8EA4] dark:border-[#4A3634] dark:bg-[#211716] dark:text-[#F5EFE6] dark:placeholder-[#C9BEB2]/50 dark:focus:border-[#6C8EA4]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="body"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#432f2e] dark:text-[#F5EFE6]"
                >
                  Message
                </label>
                <textarea
                  id="body"
                  name="body"
                  rows={4}
                  required
                  placeholder="Write your message or project details here..."
                  className="w-full rounded-xl border border-[#432f2e]/30 bg-white px-3.5 py-2.5 text-sm text-[#432f2e] outline-none transition focus:border-[#432f2e] focus:ring-2 focus:ring-[#6C8EA4] dark:border-[#4A3634] dark:bg-[#211716] dark:text-[#F5EFE6] dark:placeholder-[#C9BEB2]/50 dark:focus:border-[#6C8EA4]"
                />
              </div>

              {status && (
                <div
                  className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold ${
                    status.success
                      ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'border-rose-700/30 bg-rose-50 text-rose-900 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200'
                  }`}
                >
                  {status.success && (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#432f2e] bg-[#432f2e] px-6 py-3 text-sm font-semibold text-[#FAF6F0] transition hover:bg-[#2d1f1e] disabled:opacity-60 dark:border-[#6C8EA4] dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#B6CFE2] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Chocopie / Deep Cocoa Footer */}
      <footer className="bg-[#432f2e] px-4 py-12 text-[#FAF6F0] transition-colors dark:bg-[#18100F] sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 border-b border-[#FAF6F0]/15 pb-8 dark:border-[#4A3634] md:flex-row md:items-end">
          <div>
            <p className="font-serif text-3xl font-semibold text-[#FAF6F0] dark:text-[#F5EFE6] sm:text-4xl">
              {profile.full_name}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#B6CFE2]">
              {profile.major} &bull; {profile.university}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]/85 dark:text-[#C9BEB2]">
            <a href="#about" className="hover:text-[#B6CFE2]">
              About
            </a>
            <a href="#skills" className="hover:text-[#B6CFE2]">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#B6CFE2]">
              Projects
            </a>
            <a href="#experience" className="hover:text-[#B6CFE2]">
              Experience
            </a>
            <a href="#contact" className="hover:text-[#B6CFE2]">
              Contact
            </a>
          </div>
        </div>

        <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-[#FAF6F0]/70 dark:text-[#C9BEB2]/80 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {profile.full_name}. Built
            with Next.js, Tailwind CSS &amp; Supabase.
          </p>
        </div>
      </footer>
    </>
  );
}
