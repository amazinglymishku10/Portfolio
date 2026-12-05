import { useState } from 'react';
import { Binary, Brain, Cpu, Database, Network, Palette, Rocket } from 'lucide-react';
import { FaAws, FaJava } from 'react-icons/fa';
import {
  SiC,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPandas,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { skillCategories } from '../data/skills';
import { useInView } from '../hooks/useInView';
import { Shape } from './Shape';

const SKILL_ICONS = {
  Python: SiPython,
  Java: FaJava,
  C: SiC,
  SQL: Database,
  JavaScript: SiJavascript,
  'Machine Learning': Brain,
  'Model Training': Network,
  'Data Structures & Algorithms': Binary,
  'Python for Data Science': SiPandas,
  'GPU & Computer Architecture': Cpu,
  'React JS': SiReact,
  Vite: SiVite,
  'Tailwind CSS': SiTailwindcss,
  'Node.js & Express': SiNodedotjs,
  'AWS (S3, EC2)': FaAws,
  'Git & GitHub': SiGit,
  'VS Code': VscVscode,
  MongoDB: SiMongodb,
  'Google Antigravity': Rocket,
  Canva: Palette,
};

export function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const [ref, isInView] = useInView();

  const currentCategory =
    skillCategories.find((cat) => cat.id === activeId) || skillCategories[0];

  return (
    <section id="skills" className="relative py-20 border-b border-border">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {'[ 03 ] // TECHNICAL_STACK'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            Skills &amp; <span className="text-gradient-emerald">Capabilities</span>
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap gap-2.5 mb-8"
        >
          {skillCategories.map((category) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={`px-4 py-2 rounded-full font-mono text-xs sm:text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? 'bg-accent text-obsidian font-semibold btn-emerald-glow'
                    : 'bg-surface border border-border text-zinc-300 hover:border-accent/50 hover:text-zinc-100'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-label={currentCategory.label}
          className="rounded-[2rem] bg-surface/60 border border-border p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-zinc-100">
              {currentCategory.label}
            </h3>
            <span className="font-mono text-xs text-zinc-400">
              {currentCategory.skills.length} tools
            </span>
          </div>

          {/* Honeycomb offset grid on desktop (md:), plain grid on mobile */}
          <div
            key={currentCategory.id}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-4 justify-items-center pb-2 md:pb-6"
          >
            {currentCategory.skills.map((skill, idx) => {
              const Icon = SKILL_ICONS[skill] || Cpu;
              return (
                <div
                  key={skill}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="animate-fade-up flex flex-col items-center gap-2 md:even:translate-y-5"
                >
                  <div className="relative group">
                    <Shape
                      variant="hex"
                      className="w-20 h-20 sm:w-24 sm:h-24"
                      innerClassName="flex items-center justify-center"
                    >
                      <button
                        type="button"
                        aria-label={skill}
                        title={skill}
                        className="flex items-center justify-center w-full h-full text-zinc-400 hover:text-accent focus-visible:text-accent transition-colors focus-visible:outline-none"
                      >
                        <Icon
                          className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                      </button>
                    </Shape>
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-obsidian border border-border font-mono text-[11px] text-zinc-100 whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity z-20"
                    >
                      {skill}
                    </span>
                  </div>
                  <span className="touch-caption font-mono text-[10px] text-zinc-400 text-center leading-tight max-w-[92px]">
                    {skill}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
