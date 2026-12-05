const CLIP_MAP = {
  chamfer: 'clip-chamfer',
  notch: 'clip-notch',
  hex: 'clip-hex',
};

export function Shape({
  variant = 'squircle',
  as: Component = 'div',
  className = '',
  innerClassName = '',
  glow = true,
  children,
  ...rest
}) {
  if (variant === 'chamfer' || variant === 'notch' || variant === 'hex') {
    const clipClass = CLIP_MAP[variant];
    const defaultPad =
      variant === 'chamfer'
        ? 'p-6'
        : variant === 'notch'
        ? 'pt-5 px-4 pb-4'
        : 'p-0';

    return (
      <Component
        className={`${glow ? 'shape-glow-wrap' : ''} focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-obsidian ${className}`}
        {...rest}
      >
        <div className={`${clipClass} bg-border p-[1px] h-full w-full transition-colors`}>
          <div
            className={`${clipClass} bg-surface h-full w-full ${defaultPad} ${innerClassName}`}
          >
            {children}
          </div>
        </div>
      </Component>
    );
  }

  if (variant === 'ticket') {
    return (
      <Component
        className={`${glow ? 'shape-glow-wrap' : ''} focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-obsidian ${className}`}
        {...rest}
      >
        <div
          className={`mask-ticket bg-surface border border-border rounded-xl px-6 py-5 h-full w-full transition-colors hover:border-accent/60 ${innerClassName}`}
        >
          {children}
        </div>
      </Component>
    );
  }

  const roundedMap = {
    leaf: 'rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md bg-surface border border-border',
    pill: 'rounded-full bg-surface border border-border',
    squircle: 'rounded-[2rem] bg-surface border border-border',
    circle: 'rounded-full aspect-square bg-surface border border-border',
  };

  return (
    <Component
      className={`${roundedMap[variant] || roundedMap.squircle} ${
        glow ? 'hover:border-accent/60 transition-colors' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
