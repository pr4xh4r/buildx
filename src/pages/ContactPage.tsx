import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { BUILDX_META } from '../data/productsData';
import { HeroPixelGrid } from '../components/HeroPixelGrid';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../components/Icons';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const emailSubject = `[Build x] ${subject.trim() || 'Message from website'}`;
  const emailBody = [
    `Name: ${name.trim() || '—'}`,
    ...(replyEmail.trim() ? [`Reply Email: ${replyEmail.trim()}`] : []),
    '',
    message.trim() || '—',
  ].join('\n');

  const mailtoUrl = `mailto:${BUILDX_META.supportEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() && !subject.trim()) return;
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(BUILDX_META.supportEmail);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyMessage = () => {
    if (!message.trim() && !subject.trim()) return;
    navigator.clipboard.writeText(`${emailSubject}\n\n${emailBody}`);
    setCopiedMessage(true);
    window.setTimeout(() => setCopiedMessage(false), 2000);
  };

  return (
    <div className="space-y-8 pb-6">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--bx-muted)] hover:text-[var(--bx-accent)] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to home</span>
      </button>

      <section className="cred-card rounded-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
        <HeroPixelGrid />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-3">
              <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[var(--bx-accent)]">
                Support
              </div>
              <h1 className="font-pixel-head text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] leading-[1.06] text-[var(--bx-text)]">
                Contact Build x.
              </h1>

              <p className="text-sm text-[var(--bx-muted)] leading-relaxed">
                Questions about a tool, bug reports, or collaboration notes. Reach us directly by email.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-subtle)]">
                <a
                  href={`mailto:${BUILDX_META.supportEmail}`}
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--bx-text)] hover:text-[var(--bx-accent)] transition-colors truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[var(--bx-accent)] shrink-0" />
                  <span className="truncate">{BUILDX_META.supportEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy support email"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--bx-muted)] hover:text-[var(--bx-accent)] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[var(--bx-accent)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={BUILDX_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Build x on GitHub"
                  className="cred-outline-btn p-2.5 rounded-xl bg-[var(--bx-surface-subtle)] text-[var(--bx-text)] hover:text-[var(--bx-accent)]"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={BUILDX_META.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Build x on X"
                  className="cred-outline-btn p-2.5 rounded-xl bg-[var(--bx-surface-subtle)] text-[var(--bx-text)] hover:text-[var(--bx-accent)]"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>
                <a
                  href={BUILDX_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Build x on LinkedIn"
                  className="cred-outline-btn p-2.5 rounded-xl bg-[var(--bx-surface-subtle)] text-[var(--bx-text)] hover:text-[var(--bx-accent)]"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSend} className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--bx-border)] pb-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--bx-text)]">
                <Mail className="w-3.5 h-3.5 text-[var(--bx-accent)]" />
                <span>Send a message</span>
              </div>
              <span className="font-mono text-[11px] text-[var(--bx-dim)]">
                {BUILDX_META.supportEmail}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or @handle"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bx-surface-subtle)] border border-transparent text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:bg-[var(--bx-surface-elevated)] focus:border-[var(--bx-border-strong)] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  value={replyEmail}
                  onChange={(e) => setReplyEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bx-surface-subtle)] border border-transparent text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:bg-[var(--bx-surface-elevated)] focus:border-[var(--bx-border-strong)] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-1.5">
                Subject *
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What can we help with?"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bx-surface-subtle)] border border-transparent text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:bg-[var(--bx-surface-elevated)] focus:border-[var(--bx-border-strong)] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-1.5">
                Message *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details, tool version, or links..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bx-surface-subtle)] border border-transparent text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:bg-[var(--bx-surface-elevated)] focus:border-[var(--bx-border-strong)] transition-colors resize-none"
              />
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-2.5">
              <button
                type="submit"
                className="cred-tactile-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span>Open in Email</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="cred-outline-btn inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[var(--bx-surface-subtle)] text-xs font-semibold text-[var(--bx-text)] cursor-pointer"
              >
                {copiedMessage ? (
                  <Check className="w-3.5 h-3.5 text-[var(--bx-accent)]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedMessage ? 'Copied' : 'Copy Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
