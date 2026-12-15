import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';

const playfairDisplay = localFont({
  src: [
    {
      path: '../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2',
      weight: '400 800',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2',
      weight: '400 800',
      style: 'italic',
    },
  ],
  variable: '--font-playfair',
  display: 'swap',
});

const caveat = localFont({
  src: [
    {
      path: '../node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2',
      weight: '400 700',
      style: 'normal',
    },
  ],
  variable: '--font-caveat',
  display: 'swap',
});

const plusJakartaSans = localFont({
  src: [
    {
      path: '../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
      weight: '200 800',
      style: 'normal',
    },
  ],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Najwa Alya Nurizzah — Portfolio',
  description:
    'Portofolio Najwa Alya Nurizzah, mahasiswi D4 Teknik Informatika Politeknik Negeri Malang dengan fokus Full-Stack Web Engineering & Applied AI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${caveat.variable} ${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#EFE7DC] text-[#432f2e] font-sans selection:bg-[#B6CFE2] selection:text-[#432f2e] dark:bg-[#211716] dark:text-[#F5EFE6] dark:selection:bg-[#6C8EA4] dark:selection:text-[#211716]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
