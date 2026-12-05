import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !isTouch && !reducedMotion;
  });

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;

    document.body.classList.add('has-custom-cursor');

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas || !ctx) return;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let isHovering = false;
    let isClicking = false;
    let isInput = false;
    let cursorText = '';
    const particles = [];

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;

      const target = e.target;
      const inputEl = target?.closest?.('input, textarea, select, [contenteditable="true"]');
      isInput = Boolean(inputEl);

      const labelEl = target?.closest?.('[data-cursor]');
      cursorText = labelEl ? labelEl.getAttribute('data-cursor') || '' : '';

      const interactiveEl = target?.closest?.('a, button, [role="button"], [role="tab"], article');
      isHovering = Boolean(interactiveEl) && !isInput;

      if (!isInput && particles.length < 15) {
        particles.push({
          x: mouseX,
          y: mouseY,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          life: 1,
          size: Math.random() * 2 + 1.2,
        });
      }
    };

    const onDown = () => {
      isClicking = true;
    };
    const onUp = () => {
      isClicking = false;
    };
    const onLeave = () => {
      visible = false;
    };

    let frameId;
    const render = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.opacity = visible && !isInput ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        ringRef.current.style.opacity = visible && !isInput ? '1' : '0';
        const scale = isClicking ? 0.78 : cursorText ? 1.75 : isHovering ? 1.45 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.backgroundColor = isHovering || cursorText ? 'rgba(16, 185, 129, 0.12)' : 'transparent';
        ringRef.current.style.borderColor = isClicking ? '#34d399' : 'rgba(16, 185, 129, 0.55)';
      }

      if (labelRef.current) {
        labelRef.current.textContent = cursorText;
        labelRef.current.style.opacity = visible && cursorText && !isInput ? '1' : '0';
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.08;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(16, 185, 129, ${(p.life * 0.45).toFixed(2)})`;
          ctx.fill();
        }
      }

      frameId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave, { passive: true });
    frameId = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70]"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[71] h-9 w-9 rounded-full border border-accent/55 backdrop-blur-xs transition-[background-color,border-color,opacity] duration-150 flex items-center justify-center"
        style={{ opacity: 0 }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[8px] font-bold tracking-wider text-zinc-100 select-none"
          style={{ opacity: 0 }}
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[72] h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_#10B981]"
        style={{ opacity: 0 }}
      />
    </>
  );
}
