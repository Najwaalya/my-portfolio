import React from 'react';

export function PaperclipSvg({ className = 'w-10 h-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} drop-shadow-sm`}
      aria-hidden="true"
    >
      <path
        d="M17 24V69C17 75.6274 22.3726 81 29 81C35.6274 81 41 75.6274 41 69V21C41 12.1634 33.8366 5 25 5C16.1634 5 9 12.1634 9 21V66C9 77.598 18.402 87 30 87"
        stroke="#432f2e"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.25"
      />
      <path
        d="M17 24V69C17 75.6274 22.3726 81 29 81C35.6274 81 41 75.6274 41 69V21C41 12.1634 33.8366 5 25 5C16.1634 5 9 12.1634 9 21V66C9 77.598 18.402 87 30 87"
        stroke="#8B827E"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 24V69C17 75.6274 22.3726 81 29 81C35.6274 81 41 75.6274 41 69V21C41 12.1634 33.8366 5 25 5"
        stroke="#D4CCC8"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WaxSealEnvelopeSvg({
  className = 'w-28 h-24',
  sealColor = '#6C8EA4',
}: {
  className?: string;
  sealColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 140 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} drop-shadow-sm`}
      aria-hidden="true"
    >
      {/* Solid sticker shadow backing */}
      <rect
        x="8"
        y="14"
        width="126"
        height="86"
        rx="6"
        fill="var(--envelope-flap)"
        opacity="0.55"
      />
      {/* Main envelope body */}
      <rect
        x="6"
        y="10"
        width="126"
        height="86"
        rx="5"
        fill="var(--envelope-bg)"
        stroke="var(--envelope-stroke)"
        strokeWidth="2"
      />
      {/* Bottom & side fold shading */}
      <path
        d="M8 94L69 48L130 94H8Z"
        fill="var(--envelope-flap)"
        opacity="0.65"
      />
      <path
        d="M8 94L52 54M130 94L86 54"
        stroke="var(--envelope-stroke)"
        strokeWidth="1.3"
        strokeOpacity="0.45"
      />
      {/* Top envelope flap */}
      <path
        d="M8 12L69 58L130 12Z"
        fill="var(--envelope-flap)"
        stroke="var(--envelope-stroke)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Organic Dusty Blue wax seal */}
      <path
        d="M69 38C76 37 83 41 85 48C88 55 84 64 77 67C70 70 62 69 57 64C52 59 52 50 56 44C60 39 64 39 69 38Z"
        fill={sealColor}
        stroke="var(--envelope-stroke)"
        strokeWidth="1.8"
      />
      <circle
        cx="69"
        cy="53"
        r="10.5"
        fill="#B6CFE2"
        fillOpacity="0.35"
        stroke="#FAF6F0"
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      <path
        d="M69 47L70.8 51.3L75 53L70.8 54.7L69 59L67.2 54.7L63 53L67.2 51.3L69 47Z"
        fill="#FAF6F0"
      />
    </svg>
  );
}

export function SparkleClusterSvg({
  className = 'w-14 h-12',
  primaryFill = 'var(--accent-blue)',
  secondaryFill = 'var(--text-primary)',
}: {
  className?: string;
  primaryFill?: string;
  secondaryFill?: string;
}) {
  return (
    <svg
      viewBox="0 0 84 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} drop-shadow-sm`}
      aria-hidden="true"
    >
      {/* Bintang 4-point utama (Steel Blue) */}
      <path
        d="M34 6L39.5 22.5L56 28L39.5 33.5L34 50L28.5 33.5L12 28L28.5 22.5Z"
        fill={primaryFill}
      />
      {/* Bintang kecil (Chocopie) */}
      <path
        d="M64 30L67 39L76 42L67 45L64 54L61 45L52 42L61 39Z"
        fill={secondaryFill}
      />
      {/* Bintang mini (Steel Blue) */}
      <path
        d="M16 44L18 50L24 52L18 54L16 60L14 54L8 52L14 50Z"
        fill={primaryFill}
        opacity="0.75"
      />
    </svg>
  );
}

export function SparkleStarSvg({
  className = 'w-4 h-4',
  fill = 'currentColor',
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
        fill={fill}
      />
    </svg>
  );
}

export function PostageStampFrame({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative drop-shadow-[0_10px_22px_rgba(67,47,46,0.16)] dark:drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)] ${className}`}
    >
      <div className="postage-stamp-surface h-full p-4 sm:p-5">
        <div className="h-full rounded-sm border border-[#432f2e]/20 p-4 dark:border-[#6C8EA4]/25 sm:p-5">
          {children}
        </div>
      </div>
    </div>
  );
}

export function StickyNoteDoodle({
  variant,
  className = 'w-10 h-10',
}: {
  variant: 'laptop' | 'server' | 'spark' | 'terminal';
  className?: string;
}) {
  if (variant === 'laptop') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <rect x="9" y="10" width="30" height="20" rx="2.5" stroke="var(--text-primary)" strokeWidth="2" fill="var(--stamp-bg)" />
        <path d="M5 34H43L40 30H8L5 34Z" stroke="var(--text-primary)" strokeWidth="2" fill="#6C8EA4" strokeLinejoin="round" />
        <path d="M18 18L15 21L18 24M30 18L33 21L30 24M25 17L23 25" stroke="var(--text-primary)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 'server') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <rect x="10" y="9" width="28" height="12" rx="2" stroke="var(--text-primary)" strokeWidth="2" fill="var(--stamp-bg)" />
        <rect x="10" y="26" width="28" height="12" rx="2" stroke="var(--text-primary)" strokeWidth="2" fill="#6C8EA4" fillOpacity="0.45" />
        <circle cx="16" cy="15" r="2" fill="var(--text-primary)" />
        <circle cx="16" cy="32" r="2" fill="var(--text-primary)" />
        <path d="M22 15H33M22 32H33" stroke="var(--text-primary)" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 'spark') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <circle cx="22" cy="22" r="11" stroke="var(--text-primary)" strokeWidth="2" fill="var(--stamp-bg)" />
        <path d="M30 30L39 39" stroke="var(--text-primary)" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M22 16L23.5 20.5L28 22L23.5 23.5L22 28L20.5 23.5L16 22L20.5 20.5L22 16Z" fill="var(--text-primary)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="10" width="32" height="28" rx="3" stroke="var(--text-primary)" strokeWidth="2" fill="var(--stamp-bg)" />
      <path d="M8 17H40" stroke="var(--text-primary)" strokeWidth="1.8" />
      <path d="M15 24L20 28L15 32M23 32H32" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GithubIconSvg({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function LinkedinIconSvg({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
