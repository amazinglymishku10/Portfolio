import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { navLinks, profile } from '../data/profile';

export function CommandPalette({ isOpen, onClose, onCopyEmail, onViewResume }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(() => {
    const navCmds = navLinks.map((link) => ({
      id: `nav-${link.id}`,
      label: `Jump to ${link.label}`,
      group: 'Navigation',
      icon: ArrowRight,
      action: () => {
        const el = document.getElementById(link.id);
        el?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    return [
      ...navCmds,
      {
        id: 'view-resume',
        label: 'View resume',
        group: 'Resume',
        icon: FileText,
        action: () => onViewResume(),
      },
      {
        id: 'download-resume',
        label: 'Download resume',
        group: 'Resume',
        icon: Download,
        action: () => {
          const a = document.createElement('a');
          a.href = profile.contact.resumeUrl;
          a.download = profile.contact.resumeFileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        },
      },
      {
        id: 'copy-email',
        label: `Copy email (${profile.contact.email})`,
        group: 'Actions',
        icon: Copy,
        action: () => onCopyEmail(),
      },
      {
        id: 'open-github',
        label: 'Open GitHub',
        group: 'External',
        icon: ExternalLink,
        action: () => window.open(profile.contact.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn',
        group: 'External',
        icon: ExternalLink,
        action: () => window.open(profile.contact.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-skillrack',
        label: 'Open SkillRack',
        group: 'External',
        icon: ExternalLink,
        action: () => window.open(profile.contact.skillrack, '_blank', 'noopener,noreferrer'),
      },
    ];
  }, [onCopyEmail, onViewResume]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) || cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current?.focus(), 15);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleOpenChange = (nextQuery) => {
    setQuery(nextQuery);
    setSelectedIndex(0);
  };

  const runCommand = (cmd) => {
    onClose();
    setQuery('');
    setSelectedIndex(0);
    cmd.action();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
      return;
    }
    if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      runCommand(filtered[selectedIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-start justify-center pt-[12vh] px-4 bg-obsidian/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        onKeyDown={handleKeyDown}
        className="glass rounded-[2rem] w-full max-w-xl overflow-hidden animate-fade-up"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-obsidian/40">
          <Search className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleOpenChange(e.target.value)}
            placeholder="Type a command or search..."
            aria-label="Search commands"
            className="flex-1 bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none font-mono"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul
          role="listbox"
          aria-label="Available commands"
          className="max-h-80 overflow-y-auto p-2 space-y-1"
        >
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center font-mono text-xs text-zinc-500">
              No matching commands.
            </li>
          ) : (
            filtered.map((cmd, idx) => {
              const Icon = cmd.icon || Terminal;
              const isSelected = idx === selectedIndex;
              return (
                <li key={cmd.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => runCommand(cmd)}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors ${
                      isSelected
                        ? 'bg-accent/15 text-zinc-100 border border-accent/40'
                        : 'text-zinc-300 hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-accent' : 'text-zinc-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{cmd.label}</span>
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 shrink-0">
                      {cmd.group}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="px-4 py-2.5 border-t border-white/10 bg-obsidian/40 flex items-center justify-between font-mono text-[11px] text-zinc-500">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
