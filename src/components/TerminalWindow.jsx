import { Shape } from './Shape';

export function TerminalWindow({ title = 'zsh', children, className = '' }) {
  return (
    <Shape
      variant="notch"
      className={className}
      innerClassName="pt-5 px-0 pb-0"
    >
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-obsidian/60">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
          <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
          <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
        </div>
        <span className="font-mono text-xs text-zinc-400 truncate">{title}</span>
        <div className="w-12" aria-hidden="true" />
      </div>
      <div className="p-4 sm:p-5 font-mono text-sm">{children}</div>
    </Shape>
  );
}
