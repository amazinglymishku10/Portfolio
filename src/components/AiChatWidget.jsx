import { useEffect, useRef, useState } from 'react';

const QUICK_PROMPTS = [
  'Prolync Infotech internship?',
  'Projects & IEEEXtreme stats',
  'GPU & NVIDIA/AMD career goal',
  '11 Certifications & tech stack'
];

function FormattedText({ text }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        const isBullet = trimmed.startsWith('* ') || trimmed.startsWith('- ');
        const cleanLine = isBullet ? trimmed.slice(2) : line;
        const parts = cleanLine.split(/(\*\*[^*]+\*\*)/g);

        const rendered = parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-semibold text-emerald-300">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={pIdx}>{part}</span>;
        });

        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="font-mono text-emerald-400 text-xs mt-0.5">▸</span>
              <span className="flex-1">{rendered}</span>
            </div>
          );
        }

        return <p key={idx}>{rendered}</p>;
      })}
    </div>
  );
}

export default function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'Hi! Ask me about Mishanth’s **Prolync Infotech** internship, **NeuroMesh Grid** project, **8.73 CGPA**, or **GPU architecture** goals.'
    }
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  const sendMessage = async (textToSend) => {
    const userMsg = textToSend.trim();
    if (!userMsg || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: messages.slice(1)
        })
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: data.reply || 'Sorry, I could not generate a response.' }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: 'Connection error. Please try again.' }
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
      {open && (
        <div className="mb-3 w-[22rem] sm:w-[25rem] rounded-2xl border border-emerald-500/25 bg-[#0b0f0e]/95 text-zinc-100 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl flex flex-col overflow-hidden">
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#111715]">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="font-mono text-xs tracking-wider uppercase text-zinc-200">
                &gt; cypher.ai <span className="text-emerald-400">█</span>
              </span>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close AI chat"
              className="font-mono text-xs text-zinc-400 hover:text-emerald-400 px-1.5 py-0.5 rounded transition"
            >
              [ESC]
            </button>
          </div>

          {/* Chat Body */}
          <div className="h-80 overflow-y-auto p-4 space-y-3 text-[13.5px]">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl max-w-[88%] ${
                  m.role === 'user'
                    ? 'ml-auto bg-emerald-500 text-zinc-950 font-medium shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                    : 'mr-auto bg-[#141a18] border border-white/10 text-zinc-200'
                }`}
              >
                {m.role === 'user' ? m.text : <FormattedText text={m.text} />}
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="pt-1 space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  // quick queries
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="text-left font-mono text-[11.5px] bg-[#141a18] hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/40 text-zinc-300 hover:text-emerald-300 px-2.5 py-1.5 rounded-lg transition"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="font-mono text-xs text-emerald-400 flex items-center gap-1.5">
                <span>&gt; querying model...</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center border-t border-white/10 bg-[#0e1312] p-2.5 gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, CGPA..."
              className="flex-1 bg-[#161d1b] border border-white/10 focus:border-emerald-500/50 text-zinc-100 placeholder-zinc-500 text-sm rounded-xl px-3 py-2 outline-none transition"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-zinc-950 font-semibold px-3.5 py-2 rounded-xl text-sm transition cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Pill Matching Hero Button */}
      <button
        onClick={() => setOpen(!open)}
        className="ml-auto flex items-center gap-2.5 rounded-full bg-[#111715]/95 hover:bg-[#161f1c] border border-emerald-500/40 hover:border-emerald-400 text-zinc-100 px-4 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.75)] backdrop-blur-md text-sm font-medium transition cursor-pointer"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        <span className="font-mono text-xs tracking-wide text-emerald-300">
          {open ? 'close_ai' : 'ask_ai()'}
        </span>
      </button>
    </div>
  );
}