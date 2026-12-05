import { useCallback, useRef, useState } from 'react';
import { Cpu } from 'lucide-react';

const CLUSTERS = [
  {
    id: 'ai',
    label: 'AI & MODEL TRAINING',
    description: 'B.E. CSE (AI & ML) track focused on Artificial Intelligence, Machine Learning, and model training.',
    rows: [0, 1],
  },
  {
    id: 'fullstack',
    label: 'FULL-STACK DEVELOPMENT',
    description: 'Building software with React JS, Vite, Node.js, Express.js, MongoDB, and AWS S3.',
    rows: [2, 3],
  },
  {
    id: 'gpu',
    label: 'GPU & COMPUTER ARCHITECTURE',
    description: 'Fascinated by GPUs and aiming to contribute to next-gen computing at NVIDIA or AMD.',
    rows: [4, 5],
  },
];

const COLS = 9;
const ROWS = 6;
const TOTAL_CORES = COLS * ROWS;

export function GpuDieView() {
  const gridRef = useRef(null);
  const [pointer, setPointer] = useState(null);
  const [activeCluster, setActiveCluster] = useState(null);

  const handlePointerMove = useCallback((e) => {
    if (!gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    setPointer({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setPointer(null);
  }, []);

  const selectedCluster = CLUSTERS.find((c) => c.id === activeCluster);

  return (
    <div className="p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-200">
          <Cpu className="w-4 h-4 text-accent" aria-hidden="true" />
          <span>SILICON_DIE // INTERACTIVE_CORES</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-400">
          Hover or tap clusters
        </span>
      </div>

      {/* Interactive Cluster Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {CLUSTERS.map((cluster) => {
          const isSelected = activeCluster === cluster.id;
          return (
            <button
              key={cluster.id}
              type="button"
              onMouseEnter={() => setActiveCluster(cluster.id)}
              onMouseLeave={() => setActiveCluster(null)}
              onClick={() =>
                setActiveCluster((prev) => (prev === cluster.id ? null : cluster.id))
              }
              className={`px-2.5 py-1 rounded-lg font-mono text-[10px] tracking-wider border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isSelected
                  ? 'bg-accent/20 border-accent text-accent font-semibold'
                  : 'bg-white/5 border-white/10 text-zinc-300 hover:border-accent/40'
              }`}
            >
              {cluster.label}
            </button>
          );
        })}
      </div>

      {/* GPU Core Grid */}
      <div
        ref={gridRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative rounded-2xl bg-obsidian/70 border border-white/10 p-3 sm:p-4 select-none"
      >
        <div className="grid grid-cols-9 gap-1.5 sm:gap-2">
          {Array.from({ length: TOTAL_CORES }).map((_, idx) => {
            const row = Math.floor(idx / COLS);
            const col = idx % COLS;
            const cluster = CLUSTERS.find((c) => c.rows.includes(row));
            const isClusterActive = activeCluster && cluster?.id === activeCluster;

            let proximityGlow = 0;
            if (pointer) {
              const cx = (col + 0.5) / COLS;
              const cy = (row + 0.5) / ROWS;
              const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
              proximityGlow = Math.max(0, 1 - dist / 0.36);
            }

            const intensity = isClusterActive ? 0.92 : proximityGlow;

            return (
              <button
                key={idx}
                type="button"
                aria-label={`${cluster?.label || 'GPU'} core ${idx + 1}`}
                onClick={() =>
                  setActiveCluster((prev) =>
                    prev === cluster?.id ? null : cluster?.id || null
                  )
                }
                style={{
                  backgroundColor:
                    intensity > 0.08
                      ? `rgba(16, 185, 129, ${(0.12 + intensity * 0.65).toFixed(2)})`
                      : 'rgba(255, 255, 255, 0.04)',
                  borderColor:
                    intensity > 0.15
                      ? `rgba(16, 185, 129, ${(0.35 + intensity * 0.65).toFixed(2)})`
                      : 'rgba(255, 255, 255, 0.08)',
                  boxShadow:
                    intensity > 0.35
                      ? `0 0 ${Math.round(intensity * 14)}px rgba(16, 185, 129, 0.45)`
                      : 'none',
                }}
                className="aspect-square rounded-md border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              />
            );
          })}
        </div>

        {/* Glass Tooltip */}
        <div
          className="mt-3 min-h-[48px] rounded-xl bg-white/5 border border-white/10 px-3 py-2 flex items-center"
          role="status"
          aria-live="polite"
        >
          {selectedCluster ? (
            <div className="space-y-0.5">
              <p className="font-mono text-[10px] text-accent font-semibold">
                {selectedCluster.label}
              </p>
              <p className="text-xs text-zinc-200">{selectedCluster.description}</p>
            </div>
          ) : (
            <p className="font-mono text-xs text-zinc-400">
              Move pointer across the silicon die or select a cluster to inspect architecture.
            </p>
          )}
        </div>
      </div>

      {/* Mono Stats Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 font-mono text-[11px] text-zinc-400">
        <span>
          CORES: <span className="text-accent">ACTIVE</span>
        </span>
        <span>
          TARGETS: <span className="text-zinc-200">NVIDIA · AMD</span>
        </span>
        <span>
          MINDSET: <span className="text-zinc-200">LEARNING_AS_I_GO</span>
        </span>
      </div>
    </div>
  );
}
