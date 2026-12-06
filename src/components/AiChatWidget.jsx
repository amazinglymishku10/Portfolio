import { useEffect, useRef, useState } from 'react';

const TOPIC_CHIPS = [
  { label: 'Projects', prompt: 'Give me a breakdown of Mishanth’s projects and which ones are live vs concepts.' },
  { label: 'Internship', prompt: 'Tell me about Mishanth’s current internship at Prolync Infotech Private Limited.' },
  { label: 'NPTEL & Certs', prompt: 'List Mishanth’s NPTEL scores and technical certifications.' },
  { label: 'AI + Hardware', prompt: 'Why is Mishanth aiming for AI and computer hardware / GPU architecture?' },
  { label: 'Achievements', prompt: 'What are Mishanth’s hackathon, IEEE Xtreme, and drone challenge achievements?' },
  { label: 'Links & Contact', prompt: 'Share Mishanth’s GitHub, LinkedIn, SkillRack, and email.' }
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'ai',
  text: 'Welcome to **CYPHER AI** — Mishanth’s interactive portfolio terminal.\n\nTap any topic below or ask about **ReCircuit**, **Prolync Infotech**, **8.73 CGPA**, or his **AI + hardware** vision.',
  animate: false
};

function renderInlineTokens(text) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g);
  return tokens.map((token, idx) => {
    if (!token) return null;

    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-emerald-300">
          {token.slice(2, -2)}
        </strong>
      );
    }

    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic text-zinc-400">
          {token.slice(1, -1)}
        </em>
      );
    }

    if (token.startsWith('http://') || token.startsWith('https://')) {
      const label = token.includes('github.com')
        ? 'GitHub Profile ↗'
        : token.includes('linkedin.com')
        ? 'LinkedIn Profile ↗'
        : token.includes('skillrack.com')
        ? 'SkillRack Resume ↗'
        : token;
      return (
        <a
          key={idx}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 rounded-md transition break-all my-0.5"
        >
          {label}
        </a>
      );
    }

    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(token)) {
      return (
        <a
          key={idx}
          href={`mailto:${token}`}
          className="font-mono text-xs text-emerald-300 underline decoration-emerald-500/50 hover:text-emerald-200"
        >
          {token}
        </a>
      );
    }

    return <span key={idx}>{token.replace(/\*/g, '')}</span>;
  });
}

function FormattedText({ text }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed break-words">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        const isBullet = trimmed.startsWith('* ') || trimmed.startsWith('- ');
        const cleanLine = isBullet ? trimmed.slice(2) : line;

        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span className="font-mono text-emerald-400 text-xs mt-0.5 shrink-0">▸</span>
              <span className="flex-1 min-w-0">{renderInlineTokens(cleanLine)}</span>
            </div>
          );
        }

        return <p key={idx}>{renderInlineTokens(cleanLine)}</p>;
      })}
    </div>
  );
}

function TypewriterMessage({ text, animate, onTick }) {
  const [shownCount, setShownCount] = useState(animate ? 0 : text.length);

  useEffect(() => {
    if (!animate) {
      setShownCount(text.length);
      return;
    }
    setShownCount(0);
    const step = Math.max(2, Math.ceil(text.length / 65));
    const interval = setInterval(() => {
      setShownCount((prev) => {
        const next = prev + step;
        if (next >= text.length) {
          clearInterval(interval);
          return text.length;
        }
        return next;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [text, animate]);

  useEffect(() => {
    if (animate && shownCount < text.length && onTick) {
      onTick();
    }
  }, [shownCount, animate, text.length, onTick]);

  const isTyping = animate && shownCount < text.length;
  return (
    <div>
      <FormattedText text={text.slice(0, shownCount)} />
      {isTyping && <span className="inline-block font-mono text-emerald-400 ml-1 animate-pulse">█</span>}
    </div>
  );
}

export default function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (open) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [messages, loading, open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\*\*/g, ''));
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard errors on insecure contexts
    }
  };

  const handleClear = () => {
    setMessages([{ ...INITIAL_MESSAGE, id: `welcome-${Date.now()}` }]);
  };

  const sendMessage = async (textToSend) => {
    const userMsg = textToSend.trim();
    if (!userMsg || loading) return;

    const userEntry = { id: `u-${Date.now()}`, role: 'user', text: userMsg, animate: false };
    setMessages((prev) => [...prev, userEntry]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: messages.slice(1).map(({ role, text }) => ({ role, text }))
        })
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'ai',
          text: data.reply || 'Sorry, I could not generate a response.',
          animate: true
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'ai',
          text: 'Connection error. Please try again.',
          animate: false
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <style>{`
        .cypher-no-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .cypher-no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        @keyframes cypherPopIn {
          0% { opacity: 0; transform: translateY(12px) scale(0.97); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .cypher-panel-enter {
          animation: cypherPopIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {open && (
        <div className="cypher-panel-enter mb-3 w-[22.5rem] sm:w-[26rem] rounded-2xl border border-emerald-500/30 bg-[#090d0c]/95 text-zinc-100 shadow-[0_24px_70px_rgba(0,0,0,0.9),0_0_30px_rgba(16,185,129,0.08)] backdrop-blur-xl flex flex-col overflow-hidden">
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-gradient-to-r from-[#101815] via-[#131d19] to-[#0e1412]">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              </span>
              <div className="flex flex-col">
                <span className="font-mono text-xs tracking-wider uppercase text-zinc-100 flex items-center gap-1.5">
                  &gt; cypher.ai <span className="text-emerald-400">█</span>
                </span>
                <span className="font-mono text-[10px] text-emerald-400/80 tracking-wide">
                  mishanth.h // portfolio_agent
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title="Reset conversation"
                  className="font-mono text-[11px] text-zinc-400 hover:text-emerald-300 bg-white/5 hover:bg-emerald-500/10 border border-white/10 px-2 py-0.5 rounded transition cursor-pointer"
                >
                  [CLR]
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI chat"
                className="font-mono text-[11px] text-zinc-400 hover:text-emerald-300 bg-white/5 hover:bg-emerald-500/10 border border-white/10 px-2 py-0.5 rounded transition cursor-pointer"
              >
                [ESC]
              </button>
            </div>
          </div>

          {/* Chat Body */}
          <div className="cypher-no-scrollbar h-[21rem] overflow-y-auto overflow-x-hidden p-4 space-y-3 text-[13.5px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`group relative p-3.5 rounded-2xl max-w-[90%] break-words ${
                  m.role === 'user'
                    ? 'ml-auto bg-emerald-500 text-zinc-950 font-medium shadow-[0_4px_20px_rgba(16,185,129,0.25)]'
                    : 'mr-auto bg-[#121816] border border-white/10 hover:border-emerald-500/25 text-zinc-200 transition-colors'
                }`}
              >
                {m.role === 'user' ? (
                  m.text
                ) : (
                  <>
                    <TypewriterMessage text={m.text} animate={m.animate} onTick={scrollToBottom} />
                    {m.id !== 'welcome' && (
                      <div className="mt-2 pt-1.5 border-t border-white/5 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCopy(m.id, m.text)}
                          className="font-mono text-[10.5px] text-zinc-500 hover:text-emerald-300 transition cursor-pointer"
                        >
                          {copiedId === m.id ? '✓ copied' : 'copy_text()'}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}

            {loading && (
              <div className="mr-auto bg-[#121816] border border-emerald-500/20 rounded-2xl px-3.5 py-2.5 font-mono text-xs text-emerald-300 flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce" />
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:150ms]" />
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:300ms]" />
                <span className="ml-1 text-zinc-400">querying knowledge base...</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Docked Interactive Topic Strip */}
          <div className="cypher-no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 py-2 border-t border-white/10 bg-[#0c1110]">
            {TOPIC_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                disabled={loading}
                onClick={() => sendMessage(chip.prompt)}
                className="shrink-0 font-mono text-[11px] bg-[#141b19] hover:bg-emerald-500/15 disabled:opacity-40 border border-white/10 hover:border-emerald-500/40 text-zinc-300 hover:text-emerald-300 px-2.5 py-1 rounded-full transition cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center border-t border-white/10 bg-[#0a0e0d] p-2.5 gap-2"
          >
            <span className="font-mono text-xs text-emerald-400 pl-1 select-none">&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, CGPA..."
              className="flex-1 bg-[#141b19] border border-white/10 focus:border-emerald-500/50 text-zinc-100 placeholder-zinc-500 text-sm rounded-xl px-3 py-2 outline-none transition"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-zinc-950 font-mono font-semibold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Run
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Pill */}
      <button
        onClick={() => setOpen(!open)}
        className="group ml-auto flex items-center gap-2.5 rounded-full bg-[#0f1513]/95 hover:bg-[#151e1b] border border-emerald-500/45 hover:border-emerald-400 text-zinc-100 px-4 py-2.5 shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_20px_rgba(16,185,129,0.18)] backdrop-blur-md text-sm font-medium transition-all duration-200 hover:scale-[1.03] cursor-pointer"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <span className="font-mono text-xs tracking-wide text-emerald-300 group-hover:text-emerald-200">
          {open ? 'close_ai()' : 'ask_ai()'}
        </span>
      </button>
    </div>
  );
}