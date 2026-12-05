export function LivingBackground() {
  return (
    <>
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="liquid">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Fixed edge-masked emerald grid + left/right soft emerald radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-edge-grid" />
        <div className="absolute top-1/4 -left-48 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[150px]" />
        <div className="absolute bottom-1/4 -right-48 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[150px]" />
      </div>
    </>
  );
}
