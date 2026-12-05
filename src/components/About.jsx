import { useState } from 'react';
import { Brain, Code2, Cpu, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';
import { useInView } from '../hooks/useInView';
import { CodeEditor } from './CodeEditor';
import { GpuDieView } from './GpuDieView';
import { Shape } from './Shape';

const ABOUT_ICONS = {
  brain: Brain,
  code: Code2,
  cpu: Cpu,
  sparkles: Sparkles,
};

export function About() {
  const [ref, isInView] = useInView();
  const [activeTab, setActiveTab] = useState('profile');
  const [transitioning, setTransitioning] = useState(false);

  const switchTab = (nextTab) => {
    if (nextTab === activeTab) return;
    setTransitioning(true);
    setTimeout(() => {
      setActiveTab(nextTab);
      setTransitioning(false);
    }, 140);
  };

  return (
    <section id="about" className="relative py-20 border-b border-border">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {'[ 01 ] // ABOUT_ME'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            {profile.aboutHeadline.prefix}{' '}
            <span className="text-gradient-emerald">{profile.aboutHeadline.accent}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Icon highlight rows (leaf) + 3 quick-fact tiles (leaf/chamfer) + Speaks strip (pill) */}
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              {profile.aboutHighlights.map((item) => {
                const Icon = ABOUT_ICONS[item.icon] || Cpu;
                return (
                  <Shape
                    key={item.text}
                    variant="leaf"
                    className="px-5 py-3.5 flex items-center gap-3.5"
                  >
                    <Icon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    <span className="text-sm text-zinc-200 leading-snug">{item.text}</span>
                  </Shape>
                );
              })}
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {profile.aboutFacts.map((fact, idx) => {
                const variant = idx % 2 === 0 ? 'leaf' : 'chamfer';
                return (
                  <Shape
                    key={fact.label}
                    variant={variant}
                    className="h-full"
                    innerClassName={variant === 'chamfer' ? 'p-4' : ''}
                  >
                    <div className={variant === 'leaf' ? 'p-4' : ''}>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {fact.label}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-zinc-100 mt-1">
                        {fact.value}
                      </p>
                    </div>
                  </Shape>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono text-xs text-zinc-400 mr-1">Speaks:</span>
              {profile.profileObject.languagesSpoken.map((lang) => (
                <Shape
                  key={lang}
                  variant="pill"
                  className="px-3 py-1 font-mono text-xs text-zinc-200"
                >
                  {lang}
                </Shape>
              ))}
            </div>
          </div>

          {/* Right Column: Notch Code Editor / GPU Die Window */}
          <Shape
            variant="notch"
            className="lg:col-span-6 min-w-0 h-full"
            innerClassName="pt-5 px-0 pb-0 flex flex-col justify-between"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-border bg-obsidian/50">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              </div>

              <div role="tablist" aria-label="About panel view" className="flex items-center gap-1.5">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'profile'}
                  onClick={() => switchTab('profile')}
                  className={`px-3 py-1 rounded-full font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    activeTab === 'profile'
                      ? 'bg-accent text-obsidian font-semibold'
                      : 'bg-obsidian/60 border border-border text-zinc-300 hover:text-zinc-100'
                  }`}
                >
                  Profile.jsx
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'gpu'}
                  onClick={() => switchTab('gpu')}
                  className={`px-3 py-1 rounded-full font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    activeTab === 'gpu'
                      ? 'bg-accent text-obsidian font-semibold'
                      : 'bg-obsidian/60 border border-border text-zinc-300 hover:text-zinc-100'
                  }`}
                >
                  GPU_Die.view
                </button>
              </div>
            </div>

            <div
              className={`flex-1 flex flex-col justify-between transition-all duration-200 ${
                transitioning ? 'opacity-0 blur-[2px]' : 'opacity-100 blur-0'
              }`}
            >
              {activeTab === 'profile' ? <CodeEditor /> : <GpuDieView />}
            </div>
          </Shape>
        </div>
      </div>
    </section>
  );
}
