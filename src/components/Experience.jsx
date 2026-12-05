import { useEffect, useState } from 'react';
import { experienceLogs } from '../data/experience';
import { useInView } from '../hooks/useInView';
import { TerminalWindow } from './TerminalWindow';

const GIT_CMD = '$ git log --graph --oneline';

export function Experience() {
  const [ref, isInView] = useInView({ threshold: 0.15 });
  const [typedLen, setTypedLen] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return GIT_CMD.length;
    }
    return 0;
  });

  useEffect(() => {
    if (!isInView || typedLen >= GIT_CMD.length) return undefined;
    const timer = setTimeout(() => {
      setTypedLen((prev) => prev + 1);
    }, 35);
    return () => clearTimeout(timer);
  }, [isInView, typedLen]);

  const cmdDone = typedLen >= GIT_CMD.length;

  return (
    <section id="experience" className="relative py-20 border-b border-border">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {'[ 04 ] // TIMELINE'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            Experience &amp; <span className="text-gradient-emerald">Milestones</span>
          </h2>
        </div>

        <TerminalWindow title="zsh — git log --graph --oneline">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-300 pb-3 border-b border-border">
              <span className="text-accent select-none">❯</span>
              <span>{GIT_CMD.slice(0, typedLen)}</span>
              {!cmdDone && (
                <span className="inline-block w-2 h-4 bg-accent animate-blink" aria-hidden="true" />
              )}
            </div>

            <div className="space-y-5">
              {experienceLogs.map((entry, idx) => {
                const isLast = idx === experienceLogs.length - 1;
                return (
                  <div
                    key={entry.hash}
                    style={{ transitionDelay: `${idx * 80}ms` }}
                    className={`flex gap-4 transition-all duration-500 ${
                      cmdDone ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <div className="flex flex-col items-center select-none pt-0.5" aria-hidden="true">
                      <span className="text-accent font-bold leading-none">*</span>
                      {!isLast && <span className="w-px flex-1 bg-border mt-2" />}
                    </div>

                    <div className="pb-1 space-y-1 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                        <span className="text-accent font-semibold">{entry.hash}</span>
                        <span className="text-zinc-500">|</span>
                        <span className="text-zinc-400">{entry.date}</span>
                      </div>
                      <h3 className="font-sans text-base sm:text-lg font-bold text-zinc-100">
                        {entry.title}
                      </h3>
                      <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                        {entry.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
}
