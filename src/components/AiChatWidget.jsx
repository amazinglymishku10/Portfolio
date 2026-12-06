import { useState } from 'react';

export default function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! Ask me anything about Mishanth’s projects, skills, or experience.' }
  ]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: data.reply || 'Sorry, I could not generate a response.' }
      ]);
    } catch {
      setMessages((prev) => [...prev, { role: 'ai', text: 'Network error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {open && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl border border-white/15 bg-zinc-900/95 text-white shadow-2xl backdrop-blur-md flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-zinc-800/80">
            <span className="text-sm font-semibold">Ask Portfolio AI</span>
            <button onClick={() => setOpen(false)} className="text-zinc-400 hover:text-white text-sm">
              ✕
            </button>
          </div>

          <div className="h-72 overflow-y-auto p-4 space-y-3 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl max-w-[85%] ${
                  m.role === 'user'
                    ? 'ml-auto bg-blue-600 text-white'
                    : 'mr-auto bg-zinc-800 text-zinc-100'
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <div className="text-xs text-zinc-400">Thinking...</div>}
          </div>

          <form onSubmit={sendMessage} className="flex border-t border-white/10 p-2 gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects..."
              className="flex-1 bg-zinc-800 text-white text-sm rounded-lg px-3 py-2 outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-3 py-2 rounded-lg text-sm font-medium"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="ml-auto flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-4 py-3 shadow-lg text-sm font-semibold transition"
      >
        {open ? 'Close AI' : '✨ Ask AI'}
      </button>
    </div>
  );
}