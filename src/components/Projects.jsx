import { projects } from '../data/projects';
import { useInView } from '../hooks/useInView';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const [ref, isInView] = useInView();

  return (
    <section id="projects" className="relative py-20 border-b border-border">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {'[ 02 ] // FEATURED_WORK'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            Selected <span className="text-gradient-emerald">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
