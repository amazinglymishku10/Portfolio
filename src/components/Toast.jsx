import { Check } from 'lucide-react';

export function Toast({ message, visible }) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="glass fixed bottom-6 right-6 z-[90] flex items-center gap-2.5 px-5 py-3 rounded-[2rem] border-accent/50 font-mono text-xs sm:text-sm text-zinc-100 animate-fade-up"
    >
      <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
