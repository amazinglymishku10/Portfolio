import { useCallback, useRef } from 'react';

export function GlassCard({
  as: Component = 'div',
  children,
  className = '',
  liquid = false,
  hoverGlow = true,
  ...rest
}) {
  const localRef = useRef(null);

  const handlePointerMove = useCallback((e) => {
    const el = localRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <Component
      ref={localRef}
      onPointerMove={handlePointerMove}
      className={`glass glass-specular rounded-3xl transition-all duration-300 ${
        liquid ? 'glass-liquid' : ''
      } ${hoverGlow ? 'hover:border-accent/50' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
