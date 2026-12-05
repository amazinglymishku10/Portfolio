import { useState } from 'react';
import { ExternalLink, FileCode2, Layers } from 'lucide-react';
import { SiMongodb, SiNodedotjs, SiReact, SiVite } from 'react-icons/si';
import { Shape } from './Shape';

const TECH_ICONS = {
  React: SiReact,
  Vite: SiVite,
  'Node.js': SiNodedotjs,
  MongoDB: SiMongodb,
};

export function ProjectCard({ project }) {
  const [activeTab, setActiveTab] = useState('overview');
  const archEntries = Object.entries(project.architecture);

  return (
    <Shape
      as="article"
      variant="chamfer"
      className="h-full min-w-0"
      innerClassName="p-6 sm:p-7 flex flex-col justify-between"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 border border-accent/30 font-mono text-[11px] text-accent">
            {project.badge}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="tablist"
              aria-label={`${project.title} view mode`}
              className="inline-flex rounded-full bg-obsidian border border-border p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  activeTab === 'overview'
                    ? 'bg-accent text-obsidian font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Layers className="w-3 h-3" aria-hidden="true" />
                <span>Overview</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'architecture'}
                onClick={() => setActiveTab('architecture')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  activeTab === 'architecture'
                    ? 'bg-accent text-obsidian font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <FileCode2 className="w-3 h-3" aria-hidden="true" />
                <span>Architecture.json</span>
              </button>
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              title="View on GitHub"
              aria-label={`View ${project.title} on GitHub`}
              className="inline-flex items-center justify-center h-7 w-7 rounded-full aspect-square bg-obsidian border border-border text-zinc-400 hover:text-accent hover:border-accent/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-zinc-100 leading-snug">
          {project.title}
        </h3>

        {activeTab === 'overview' ? (
          <div className="space-y-3">
            <p className="text-sm text-zinc-300 leading-relaxed">{project.overview}</p>
            <ul className="space-y-1.5 text-xs text-zinc-400 border-l border-border pl-3">
              {project.highlights.map((highlight, idx) => (
                <li key={idx}>{highlight}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="rounded-2xl bg-obsidian border border-border p-4 font-mono text-xs leading-relaxed overflow-x-auto">
            <pre className="whitespace-pre-wrap break-words">
              <span className="text-zinc-500">{'{\n'}</span>
              {archEntries.map(([key, val], idx) => (
                <span key={key}>
                  <span className="text-zinc-300">{`  "${key}"`}</span>
                  <span className="text-zinc-500">: </span>
                  <span className="text-accent">{`"${val}"`}</span>
                  <span className="text-zinc-500">
                    {idx < archEntries.length - 1 ? ',\n' : '\n'}
                  </span>
                </span>
              ))}
              <span className="text-zinc-500">{'}'}</span>
            </pre>
          </div>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-border flex flex-wrap gap-1.5 items-center">
        {project.tech.map((item) => {
          const TechIcon = TECH_ICONS[item];
          if (TechIcon) {
            return (
              <span
                key={item}
                title={item}
                aria-label={item}
                className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-obsidian border border-border text-zinc-400 hover:text-accent hover:border-accent/50 transition-colors"
              >
                <TechIcon className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            );
          }
          return (
            <span
              key={item}
              className="px-2.5 py-0.5 rounded-full bg-obsidian border border-border font-mono text-[11px] text-zinc-300"
            >
              {item}
            </span>
          );
        })}
      </div>
    </Shape>
  );
}
