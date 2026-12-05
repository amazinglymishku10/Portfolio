import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-obsidian/80 backdrop-blur-md py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 text-center">
        <p className="font-mono text-xs text-zinc-400">{profile.footerText}</p>
      </div>
    </footer>
  );
}
