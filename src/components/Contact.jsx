import { useState } from 'react';
import { Copy, Download, FileText, Mail, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { useInView } from '../hooks/useInView';
import { useMagnetic } from '../hooks/useMagnetic';
import { Shape } from './Shape';

export function Contact({ onCopyEmail, onViewResume }) {
  const [ref, isInView] = useInView();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const submitRef = useMagnetic(0.2, 80);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-20">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 xl:px-20 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {'[ 06 ] // GET_IN_TOUCH'}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
              Let&apos;s <span className="text-gradient-emerald">Connect</span>
            </h2>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-border font-mono text-xs text-zinc-200">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>{profile.availability}</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-6">
            <Shape variant="squircle" className="p-6 space-y-5 flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-zinc-400">Email</p>
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="text-sm text-zinc-100 hover:text-accent transition-colors truncate block"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian border border-border hover:border-accent/60 font-mono text-xs text-zinc-200 hover:text-accent transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </button>
              </div>

              <div className="pt-4 border-t border-border flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] text-zinc-400">Phone</p>
                  <a
                    href={profile.contact.phoneHref}
                    className="text-sm font-mono text-zinc-100 hover:text-accent transition-colors"
                  >
                    {profile.contact.phone}
                  </a>
                </div>
              </div>
            </Shape>

            <Shape variant="squircle" className="p-6 space-y-3">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                <span>RESUME · PDF</span>
                <span className="text-accent">READY</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onViewResume}
                  data-cursor="VIEW"
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-full bg-obsidian border border-border hover:border-accent/60 font-mono text-xs text-zinc-100 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <FileText className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>View Resume</span>
                </button>
                <a
                  href={profile.contact.resumeUrl}
                  download={profile.contact.resumeFileName}
                  data-cursor="OPEN"
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-full bg-obsidian border border-border hover:border-accent/60 font-mono text-xs text-zinc-100 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Download className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span className="truncate">wget Mishanth_H_Resume.pdf</span>
                </a>
              </div>
            </Shape>
          </div>

          <Shape
            as="form"
            variant="squircle"
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 min-w-0 h-full p-6 sm:p-8 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-2xl bg-obsidian border border-border text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-2xl bg-obsidian border border-border text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about an internship, project, or collaboration..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-obsidian border border-border text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="font-mono text-xs text-zinc-300 border-l-2 border-accent pl-3 py-1">
                  {error}
                </p>
              )}
            </div>

            <div>
              <button
                ref={submitRef}
                type="submit"
                data-cursor="OPEN"
                className="btn-emerald-glow inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-accent text-obsidian font-semibold text-sm hover:bg-accent/90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </div>
          </Shape>
        </div>
      </div>
    </section>
  );
}
