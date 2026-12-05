import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';
import { profile } from '../data/profile';
import { GlassCard } from './GlassCard';

export function SystemMonitor() {
  const [buildHealth, setBuildHealth] = useState(98);
  const [deployLatency, setDeployLatency] = useState(94);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const timer = setInterval(() => {
      if (document.hidden) return;
      setBuildHealth((prev) => (prev === 98 ? 100 : 98));
      setDeployLatency((prev) => (prev === 94 ? 97 : 94));
    }, 2400);

    return () => clearInterval(timer);
  }, []);

  return (
    <GlassCard as="aside" liquid aria-label="System monitor status" className="rounded-2xl">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-obsidian/45">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold tracking-wide text-zinc-200">
            SYSTEM_MONITOR.status
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent/15 border border-accent/40 font-mono text-[10px] text-accent">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
          </span>
          Online
        </span>
      </div>

      <div className="p-4 space-y-3">
        <dl className="space-y-1.5 font-mono text-xs">
          {profile.systemMonitor.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-4 py-1 border-b border-white/10 last:border-b-0"
            >
              <dt className="text-zinc-400">{item.label}</dt>
              <dd className="text-zinc-100 text-right font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="pt-2 border-t border-white/10 space-y-2 font-mono text-[11px]">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-zinc-400">Build Status</span>
              <span className="text-accent">Passing ({buildHealth}%)</span>
            </div>
            <div className="h-1 w-full rounded-full bg-obsidian/80 overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-700"
                style={{ width: `${buildHealth}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-zinc-400">Deploy</span>
              <span className="text-zinc-200">AWS S3 ({deployLatency}%)</span>
            </div>
            <div className="h-1 w-full rounded-full bg-obsidian/80 overflow-hidden">
              <div
                className="h-full bg-accent/80 rounded-full transition-all duration-700"
                style={{ width: `${deployLatency}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
