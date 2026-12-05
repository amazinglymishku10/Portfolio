import { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/profile';

export function SideRails() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    let frameId = null;
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        total > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))) : 0;
      setScrollPct(pct);
    };

    const onScroll = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      {/* Left Rail: thin gradient line -> GitHub -> LinkedIn -> thin gradient line */}
      <aside
        aria-label="Social links"
        className="fixed left-5 2xl:left-8 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col items-center gap-3.5 select-none"
      >
        <span className="w-px h-16 bg-gradient-to-b from-transparent to-accent/60" aria-hidden="true" />

        <a
          href={profile.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          data-cursor="OPEN"
          className="inline-flex items-center justify-center h-9 w-9 rounded-full aspect-square bg-surface border border-border text-zinc-400 hover:text-accent hover:border-accent/60 hover:shadow-[0_0_12px_rgba(16,185,129,0.35)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FaGithub className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>

        <a
          href={profile.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          data-cursor="OPEN"
          className="inline-flex items-center justify-center h-9 w-9 rounded-full aspect-square bg-surface border border-border text-zinc-400 hover:text-accent hover:border-accent/60 hover:shadow-[0_0_12px_rgba(16,185,129,0.35)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FaLinkedin className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>

        <span className="w-px h-16 bg-gradient-to-t from-transparent to-accent/60" aria-hidden="true" />
      </aside>

      {/* Right Rail: Chennai • 13.08°N -> vertical scroll-progress bar with glow -> percentage */}
      <aside
        aria-label="Scroll progress"
        className="fixed right-5 2xl:right-8 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col items-center gap-3.5 select-none"
      >
        <span className="font-mono text-[10px] tracking-widest text-zinc-400 [writing-mode:vertical-rl]">
          Chennai • 13.08°N
        </span>

        <div className="w-1.5 h-32 rounded-full bg-surface border border-border overflow-hidden flex flex-col justify-start">
          <div
            className="w-full rounded-full bg-accent shadow-[0_0_12px_#10B981] transition-[height] duration-100"
            style={{ height: `${Math.max(8, scrollPct)}%` }}
          />
        </div>

        <span className="font-mono text-[11px] text-accent tabular-nums">
          {String(scrollPct).padStart(2, '0')}%
        </span>
      </aside>
    </>
  );
}
