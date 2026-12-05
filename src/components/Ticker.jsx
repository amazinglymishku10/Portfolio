import { Fragment } from 'react';
import { profile } from '../data/profile';

function MarqueeHalf() {
  const repeated = [...profile.tickerItems, ...profile.tickerItems, ...profile.tickerItems];
  return (
    <div className="flex items-center shrink-0">
      {repeated.map((item, idx) => (
        <Fragment key={`${item}-${idx}`}>
          <span className="px-3 font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-zinc-300">
            {item}
          </span>
          <span className="text-accent font-mono text-sm" aria-hidden="true">
            •
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function Ticker({ reverse = false }) {
  return (
    <div
      aria-hidden="true"
      className="marquee relative w-full overflow-hidden border-y border-border bg-surface/50 py-3 select-none"
    >
      {/* Left & Right edge fades matching #09090B */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-obsidian to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-obsidian to-transparent z-10" />

      <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
        <MarqueeHalf />
        <MarqueeHalf />
      </div>
    </div>
  );
}
