import { useCallback, useRef, useState } from 'react';

export function useTilt(maxDeg = 5.5) {
  const ref = useRef(null);
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !isTouch && !reducedMotion;
  });

  const onPointerMove = useCallback(
    (e) => {
      if (!enabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * (maxDeg * 2);
      const rotateX = (0.5 - py) * (maxDeg * 2);

      ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
      ref.current.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    },
    [enabled, maxDeg]
  );

  const onPointerLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = '';
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
