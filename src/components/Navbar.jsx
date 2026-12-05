import { useState } from 'react';
import { Code2, Command, Download, Menu, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { navLinks, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { useMagnetic } from '../hooks/useMagnetic';

const sectionIds = navLinks.map((link) => link.id);

function MagneticNavLink({ link, isActive }) {
  const ref = useMagnetic(0.18, 70);
  return (
    <a
      ref={ref}
      href={`#${link.id}`}
      aria-current={isActive ? 'page' : undefined}
      className={`inline-block px-2.5 py-1.5 rounded-xl text-xs xl:text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        isActive
          ? 'text-accent bg-accent/15 border border-accent/30'
          : 'text-zinc-300 hover:text-zinc-100 hover:bg-white/5 border border-transparent'
      }`}
    >
      {link.label}
    </a>
  );
}

function SocialIconLink({ href, label, Icon }) {
  const ref = useMagnetic(0.18, 60);
  return (
    <div className="relative group shrink-0">
      <a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        data-cursor="OPEN"
        className="inline-flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full aspect-square bg-surface border border-border text-zinc-300 hover:text-accent hover:border-accent/60 hover:shadow-[0_0_12px_rgba(16,185,129,0.35)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
      </a>
      <span
        role="tooltip"
        className="pointer-events-none absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 rounded-lg glass font-mono text-[10px] text-zinc-100 whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity z-20"
      >
        {label}
      </span>
    </div>
  );
}

export function Navbar({ onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);
  const resumeRef = useMagnetic(0.2, 75);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 glass glass-liquid border-x-0 border-t-0 rounded-none">
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 h-16 flex items-center justify-between gap-2 sm:gap-3"
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          className="font-mono text-xs sm:text-sm xl:text-base font-semibold text-zinc-100 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 shrink-0"
        >
          {profile.logo}
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <MagneticNavLink link={link} isActive={activeId === link.id} />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <SocialIconLink href={profile.contact.github} label="GitHub" Icon={FaGithub} />
          <SocialIconLink href={profile.contact.linkedin} label="LinkedIn" Icon={FaLinkedin} />
          <SocialIconLink href={profile.contact.skillrack} label="SkillRack" Icon={Code2} />

          <button
            type="button"
            onClick={onOpenPalette}
            data-cursor="OPEN"
            aria-label="Open command palette (Ctrl+K)"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-border hover:border-accent/60 font-mono text-xs text-zinc-300 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Command className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>K</span>
          </button>

          <a
            ref={resumeRef}
            href={profile.contact.resumeUrl}
            download={profile.contact.resumeFileName}
            data-cursor="OPEN"
            className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border hover:border-accent/60 text-[11px] font-mono text-zinc-200 hover:text-accent transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Download Mishanth H Resume PDF"
          >
            <Download className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
            <span>wget Resume.pdf</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full aspect-square bg-surface border border-border text-zinc-300 hover:text-zinc-100 hover:border-accent/60 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t border-white/10 bg-obsidian/90 backdrop-blur-xl px-4 py-4 space-y-2"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-accent bg-accent/15'
                        : 'text-zinc-300 hover:text-zinc-100 hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={profile.contact.resumeUrl}
            download={profile.contact.resumeFileName}
            onClick={handleLinkClick}
            className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-zinc-200 hover:border-accent/60 hover:text-accent transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>wget Mishanth_H_Resume.pdf</span>
          </a>
        </div>
      )}
    </header>
  );
}
