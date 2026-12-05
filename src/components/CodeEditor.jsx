import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

const { profileObject } = profile;

const CODE_LINES = [
  [
    { text: 'const ', cls: 'text-zinc-400' },
    { text: 'developerProfile', cls: 'text-zinc-100 font-semibold' },
    { text: ' = {', cls: 'text-zinc-400' },
  ],
  [
    { text: '  institution', cls: 'text-zinc-300' },
    { text: ': ', cls: 'text-zinc-500' },
    { text: `"${profileObject.institution}"`, cls: 'text-accent' },
    { text: ',', cls: 'text-zinc-500' },
  ],
  [
    { text: '  track', cls: 'text-zinc-300' },
    { text: ': ', cls: 'text-zinc-500' },
    { text: `"${profileObject.track}"`, cls: 'text-accent' },
    { text: ',', cls: 'text-zinc-500' },
  ],
  [
    { text: '  coreInterests', cls: 'text-zinc-300' },
    { text: ': [', cls: 'text-zinc-500' },
  ],
  ...profileObject.coreInterests.map((item, idx) => [
    { text: '    ', cls: '' },
    { text: `"${item}"`, cls: 'text-accent' },
    { text: idx < profileObject.coreInterests.length - 1 ? ',' : '', cls: 'text-zinc-500' },
  ]),
  [
    { text: '  ]', cls: 'text-zinc-500' },
    { text: ',', cls: 'text-zinc-500' },
  ],
  [
    { text: '  dreamTargets', cls: 'text-zinc-300' },
    { text: ': [', cls: 'text-zinc-500' },
    { text: '"NVIDIA"', cls: 'text-accent' },
    { text: ', ', cls: 'text-zinc-500' },
    { text: '"AMD"', cls: 'text-accent' },
    { text: '],', cls: 'text-zinc-500' },
  ],
  [
    { text: '  mindset', cls: 'text-zinc-300' },
    { text: ': ', cls: 'text-zinc-500' },
    { text: `"${profileObject.mindset}"`, cls: 'text-accent' },
    { text: ',', cls: 'text-zinc-500' },
  ],
  [
    { text: '  languagesSpoken', cls: 'text-zinc-300' },
    { text: ': [', cls: 'text-zinc-500' },
    { text: '"English"', cls: 'text-accent' },
    { text: ', ', cls: 'text-zinc-500' },
    { text: '"Tamil"', cls: 'text-accent' },
    { text: ', ', cls: 'text-zinc-500' },
    { text: '"Hindi"', cls: 'text-accent' },
    { text: ']', cls: 'text-zinc-500' },
  ],
  [{ text: '};', cls: 'text-zinc-400' }],
];

export function CodeEditor() {
  const [compiled, setCompiled] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const timer = setInterval(() => {
      if (document.hidden) return;
      setCompiled((prev) => !prev);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
        <table className="w-full border-collapse">
          <tbody>
            {CODE_LINES.map((tokens, index) => (
              <tr key={index} className="hover:bg-white/[0.03] transition-colors">
                <td
                  className="pr-4 select-none text-right text-zinc-600 align-top w-8"
                  aria-hidden="true"
                >
                  {index + 1}
                </td>
                <td className="whitespace-pre">
                  {tokens.map((token, tIdx) => (
                    <span key={tIdx} className={token.cls}>
                      {token.text}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-2.5 border-t border-white/10 bg-obsidian/45 flex items-center justify-between font-mono text-xs">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${compiled ? 'bg-accent' : 'bg-zinc-400'}`}
            aria-hidden="true"
          />
          <span className={compiled ? 'text-accent' : 'text-zinc-300'}>
            {compiled ? 'Compiled successfully' : 'Compiling...'}
          </span>
          <span className="inline-block w-1.5 h-3.5 bg-accent animate-blink" aria-hidden="true" />
        </div>
        <span className="text-zinc-500">UTF-8 · JSX</span>
      </div>
    </div>
  );
}
