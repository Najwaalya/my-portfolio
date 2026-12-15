import React from 'react';
import { SparkleStarSvg } from '@/components/ScrapbookSvgs';

export function MarqueeDivider({
  items,
  variant = 'cream',
}: {
  items: string[];
  variant?: 'cream' | 'blue';
}) {
  const bgClass =
    variant === 'blue'
      ? 'bg-[#6C8EA4] border-y border-[#432f2e]/20 text-[#211716] dark:bg-[#1A2633] dark:border-[#6C8EA4]/25 dark:text-[#F5EFE6]'
      : 'bg-[#EFE7DC] border-y border-[#432f2e]/20 text-[#432f2e] dark:bg-[#2E201F] dark:border-[#4A3634] dark:text-[#C9BEB2]';

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden py-2.5 ${bgClass}`}>
      <div className="animate-marquee items-center gap-6">
        {repeated.map((text, idx) => (
          <span
            key={`${text}-${idx}`}
            className="inline-flex items-center gap-6 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <span>{text}</span>
            <SparkleStarSvg className="h-3.5 w-3.5 shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
