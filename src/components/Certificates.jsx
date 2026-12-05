import { useEffect, useMemo, useState } from 'react';
import { Award, ExternalLink, FileText } from 'lucide-react';
import { certificateCategories, certificates } from '../data/certificates';
import { useInView } from '../hooks/useInView';
import { Shape } from './Shape';

function CertificateCard({ cert, index, hasPdf, onOpenPdf }) {
  return (
    <Shape
      as="article"
      variant="ticket"
      style={{ animationDelay: `${index * 40}ms` }}
      className="animate-fade-up h-full"
      innerClassName="flex flex-col justify-between px-6 py-5"
    >
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
            <Award className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
            <span>{cert.category}</span>
          </span>
          <span className="font-mono text-[11px] text-zinc-400 shrink-0">
            {cert.date}
          </span>
        </div>

        <h3 className="text-base font-bold text-zinc-100 leading-snug">
          {cert.title}
        </h3>

        <p className="text-xs sm:text-sm text-zinc-400">{cert.issuer}</p>

        {cert.badge && (
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/30 font-mono text-[11px] text-accent">
              {cert.badge}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3.5 border-t border-border flex flex-wrap items-center justify-between gap-2">
        {cert.credentialId ? (
          <span
            className="font-mono text-[11px] text-zinc-400 truncate max-w-[155px]"
            title={cert.credentialId}
          >
            ID: {cert.credentialId}
          </span>
        ) : (
          <span className="font-mono text-[11px] text-zinc-500">
            Verified Record
          </span>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {hasPdf && (
            <button
              type="button"
              onClick={() => onOpenPdf(cert)}
              data-cursor="VIEW"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-obsidian border border-border hover:border-accent/60 font-mono text-[11px] text-zinc-200 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={`View PDF for ${cert.title}`}
            >
              <FileText className="w-3 h-3 text-accent" aria-hidden="true" />
              <span>View PDF</span>
            </button>
          )}

          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1"
              aria-label={`Verify ${cert.title}`}
            >
              <span>Verify</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </Shape>
  );
}

export function Certificates({ onOpenPdf }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [availablePdfs, setAvailablePdfs] = useState(() => new Set());
  const [ref, isInView] = useInView();

  useEffect(() => {
    let active = true;

    async function checkPdfs() {
      const results = await Promise.all(
        certificates.map(async (cert) => {
          if (!cert.pdf) return null;
          try {
            const res = await fetch(cert.pdf, { method: 'HEAD' });
            const ct = res.headers.get('content-type') || '';
            if (res.ok && ct.toLowerCase().includes('pdf')) {
              return cert.id;
            }
          } catch {
            // missing PDF
          }
          return null;
        })
      );

      if (active) {
        setAvailablePdfs(new Set(results.filter(Boolean)));
      }
    }

    checkPdfs();
    return () => {
      active = false;
    };
  }, []);

  const counts = useMemo(() => {
    const map = { All: certificates.length };
    for (const cat of certificateCategories) {
      if (cat !== 'All') {
        map[cat] = certificates.filter((c) => c.category === cat).length;
      }
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return certificates;
    return certificates.filter((cert) => cert.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="certificates" className="relative py-20 border-b border-border">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {'[ 05 ] // CREDENTIALS'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
              Verified <span className="text-gradient-emerald">Certificates</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-400">
            Showing {filtered.length} of {certificates.length} credentials
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter certificates by category"
          className="flex flex-wrap gap-2 mb-8"
        >
          {certificateCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? 'bg-accent text-obsidian font-semibold btn-emerald-glow'
                    : 'bg-surface border border-border text-zinc-300 hover:border-accent/50 hover:text-zinc-100'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    isActive
                      ? 'bg-obsidian/20 text-obsidian'
                      : 'bg-obsidian text-zinc-400'
                  }`}
                >
                  {counts[category]}
                </span>
              </button>
            );
          })}
        </div>

        <div key={selectedCategory} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filtered.map((cert, index) => (
            <CertificateCard
              key={cert.id}
              cert={cert}
              index={index}
              hasPdf={availablePdfs.has(cert.id)}
              onOpenPdf={onOpenPdf}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
