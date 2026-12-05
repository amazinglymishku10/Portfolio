import { useState } from 'react';
import { ArrowRight, Briefcase, Cpu, FileText, GraduationCap, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { useMagnetic } from '../hooks/useMagnetic';
import { Shape } from './Shape';

const HIGHLIGHT_ICONS = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  cpu: Cpu,
};

export function Hero({ onViewResume }) {
  const [imgError, setImgError] = useState(false);
  const viewProjectsRef = useMagnetic(0.2, 80);
  const contactMeRef = useMagnetic(0.2, 80);

  return (
    <section id="home" className="relative py-20 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 grid lg:grid-cols-12 gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border font-mono text-xs text-zinc-200">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span>{profile.liveStatus}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-100">
              {profile.name}
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-gradient-emerald">
              {profile.title}
            </p>
            <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
              {profile.tagline}
            </p>
          </div>

          {/* 3 concise icon + 1-line highlights */}
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
            {profile.heroHighlights.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.icon] || Cpu;
              return (
                <li key={item.text} className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              ref={viewProjectsRef}
              href="#projects"
              data-cursor="VIEW"
              className="btn-emerald-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-obsidian font-semibold text-sm hover:bg-accent/90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              ref={contactMeRef}
              href="#contact"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface border border-border text-zinc-100 font-semibold text-sm hover:border-accent/60 hover:text-accent transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
            <button
              type="button"
              onClick={onViewResume}
              data-cursor="VIEW"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface border border-border font-mono text-xs sm:text-sm text-zinc-200 hover:border-accent/60 hover:text-accent transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FileText className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>View Resume</span>
            </button>
          </div>

          {/* 4 stat tiles alternating leaf and chamfer */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {profile.heroStats.map((stat, idx) => {
              const variant = idx % 2 === 0 ? 'leaf' : 'chamfer';
              return (
                <Shape
                  key={stat.label}
                  variant={variant}
                  className="h-full"
                  innerClassName={variant === 'chamfer' ? 'p-4' : ''}
                >
                  <div className={variant === 'leaf' ? 'p-4' : ''}>
                    <div className="font-mono text-xl sm:text-2xl font-bold text-zinc-100 tabular-nums">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[11px] text-zinc-400 mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                </Shape>
              );
            })}
          </div>
        </div>

        {/* Right Column: Profile Photo Frame + `❯ now` Terminal Card */}
        <div className="lg:col-span-5 min-w-0 space-y-5">
          <div className="relative max-w-sm mx-auto lg:max-w-none">
            {/* Soft emerald glow behind photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-accent/15 blur-2xl"
            />

            {/* Viewfinder corner brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 h-5 w-5 border-t-2 border-l-2 border-accent rounded-tl-md z-20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-2 h-5 w-5 border-t-2 border-r-2 border-accent rounded-tr-md z-20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-2 h-5 w-5 border-b-2 border-l-2 border-accent rounded-bl-md z-20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-accent rounded-br-md z-20"
            />

            {/* 2px emerald gradient border frame */}
            <div className="relative rounded-2xl p-[2px] bg-gradient-to-br from-accent via-accent/40 to-zinc-700 shadow-2xl shadow-black/60">
              <div className="rounded-[14px] overflow-hidden bg-surface">
                {/* Mini terminal title bar */}
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-border bg-obsidian/80">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400">~/profile.jpg</span>
                  <div className="w-8" aria-hidden="true" />
                </div>

                {/* 4/5 Portrait Image or MH Monogram Fallback */}
                <div className="relative aspect-[4/5] bg-obsidian flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src={profile.photoUrl}
                      alt={profile.name}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div
                      aria-label="Mishanth H monogram"
                      className="flex flex-col items-center justify-center gap-2 select-none"
                    >
                      <span className="font-mono text-5xl sm:text-6xl font-extrabold tracking-tighter text-gradient-emerald">
                        MH
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        ~/profile.jpg
                      </span>
                    </div>
                  )}

                  {/* Bottom-left online status badge */}
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian/85 backdrop-blur-md border border-border font-mono text-[11px] text-zinc-100">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                    </span>
                    <span>online</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Small `❯ now` terminal card */}
          <Shape variant="notch" innerClassName="pt-6 px-5 pb-4">
            <div className="font-mono text-xs space-y-2">
              <div className="flex items-center gap-2 text-zinc-200 pb-1.5 border-b border-border">
                <span className="text-accent">❯</span>
                <span>now</span>
                <span className="inline-block w-1.5 h-3.5 bg-accent animate-blink" aria-hidden="true" />
              </div>
              <dl className="space-y-1.5">
                {profile.nowCard.map((row) => (
                  <div key={row.key} className="flex items-center justify-between gap-3">
                    <dt className="text-zinc-400">{row.key}:</dt>
                    <dd className="text-zinc-100 text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Shape>
        </div>
      </div>
    </section>
  );
}
