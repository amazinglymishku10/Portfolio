import { ArrowDownRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { useMagnetic } from '../hooks/useMagnetic';
import { Shape } from './Shape';

export function CtaBand() {
  const [ref, isInView] = useInView();
  const btnRef = useMagnetic(0.2, 80);

  return (
    <section aria-label="Call to action" className="relative py-20 border-b border-border">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <Shape
          variant="chamfer"
          innerClassName="py-12 px-6 sm:px-10 text-center"
        >
          <h2 className="flex flex-row items-center justify-center gap-2 sm:gap-4 whitespace-nowrap text-[clamp(1.75rem,6.5vw,4.5rem)] font-extrabold tracking-tight leading-none select-none">
            <span className="text-zinc-100">LEARN.</span>
            <span className="text-zinc-300">BUILD.</span>
            <span className="text-gradient-emerald">SHIP.</span>
          </h2>

          <p className="mt-4 text-xs sm:text-sm md:text-base text-zinc-400 max-w-2xl mx-auto">
            Always exploring AI, full-stack systems, and hardware — ready to collaborate on impactful engineering work.
          </p>

          <div className="mt-6">
            <a
              ref={btnRef}
              href="#contact"
              data-cursor="OPEN"
              className="btn-emerald-glow inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-obsidian font-semibold text-sm hover:bg-accent/90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <span>Contact Me</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Shape>
      </div>
    </section>
  );
}
