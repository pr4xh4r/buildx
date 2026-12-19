import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Layers,
  Mail,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  buildGitHubSubmissionUrl,
  buildMailtoSubmissionUrl,
  formatBlogSubmission,
  formatProjectSubmission,
  type SubmissionKind,
} from '../utils/submission';

interface SubmissionModalProps {
  open: boolean;
  initialKind?: SubmissionKind;
  initialName?: string;
  initialNotes?: string;
  onClose: () => void;
}

const PLATFORM_OPTIONS = ['Linux', 'macOS', 'Windows', 'Android', 'iOS', 'Web'] as const;
const PROJECT_CATEGORIES = ['Software / App', 'CLI / Tool', 'Mobile App', 'Hardware / Robotics'] as const;
const BLOG_CATEGORIES = ['Community', 'Engineering', 'Notes'] as const;

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-[var(--bx-surface-subtle)] border border-transparent text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:bg-[var(--bx-surface-elevated)] focus:border-[var(--bx-border-strong)] transition-colors';

const LABEL_CLASS =
  'block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-1.5';

export const SubmissionModal: React.FC<SubmissionModalProps> = React.memo(
  ({ open, initialKind = 'project', initialName = '', initialNotes = '', onClose }) => {
    const [kind, setKind] = useState<SubmissionKind>(initialKind);
    const [copied, setCopied] = useState(false);

    // Project fields
    const [projName, setProjName] = useState('');
    const [projTagline, setProjTagline] = useState('');
    const [projCategory, setProjCategory] = useState('Software / App');
    const [projRepoUrl, setProjRepoUrl] = useState('');
    const [projAuthor, setProjAuthor] = useState('');
    const [projPlatforms, setProjPlatforms] = useState<string[]>([]);
    const [projInstallCmd, setProjInstallCmd] = useState('');
    const [projSummary, setProjSummary] = useState('');

    // Blog fields
    const [blogTitle, setBlogTitle] = useState('');
    const [blogCategory, setBlogCategory] = useState<'Community' | 'Engineering' | 'Notes'>('Community');
    const [blogAuthor, setBlogAuthor] = useState('');
    const [blogProjectUrl, setBlogProjectUrl] = useState('');
    const [blogTags, setBlogTags] = useState('');
    const [blogExcerpt, setBlogExcerpt] = useState('');
    const [blogContent, setBlogContent] = useState('');
    const [blogSnippet, setBlogSnippet] = useState('');

    useEffect(() => {
      if (!open) return;
      setKind(initialKind);
      setCopied(false);
      if (initialKind === 'project') {
        if (initialName) setProjName(initialName);
        if (initialNotes) setProjSummary(initialNotes);
      } else {
        if (initialName) setBlogTitle(initialName);
        if (initialNotes) setBlogContent(initialNotes);
      }

      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [open, initialKind, initialName, initialNotes, onClose]);

    if (!open) return null;

    const togglePlatform = (platform: string) => {
      setProjPlatforms((prev) =>
        prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]
      );
    };

    const formatted =
      kind === 'project'
        ? formatProjectSubmission({
            name: projName,
            tagline: projTagline,
            category: projCategory,
            repoUrl: projRepoUrl,
            authorHandle: projAuthor,
            platforms: projPlatforms,
            installCommand: projInstallCmd,
            summary: projSummary,
          })
        : formatBlogSubmission({
            title: blogTitle,
            category: blogCategory,
            authorHandle: blogAuthor,
            projectUrl: blogProjectUrl,
            tags: blogTags,
            excerpt: blogExcerpt,
            content: blogContent,
            codeSnippet: blogSnippet,
          });

    const handleSubmitGitHub = (e: React.FormEvent) => {
      e.preventDefault();
      const url = buildGitHubSubmissionUrl(kind, formatted.issueTitle, formatted.body);
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    const handleCopy = () => {
      navigator.clipboard.writeText(`${formatted.issueTitle}\n\n${formatted.body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    };

    const mailtoUrl = buildMailtoSubmissionUrl(formatted.emailSubject, formatted.body);

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Submit to Build x"
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/40 backdrop-blur-md"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="cred-card animate-sheet-in w-full sm:max-w-2xl rounded-t-2xl sm:rounded-2xl p-6 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          <div className="sm:hidden w-10 h-1 rounded-full bg-[var(--bx-border-strong)] mx-auto -mt-2 mb-2" />

          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-lg bg-[var(--bx-accent-soft)] text-[var(--bx-accent)]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Reviewed by Build x before publishing</span>
              </div>
              <h2 className="font-pixel-head text-2xl sm:text-3xl font-bold tracking-tight text-[var(--bx-text)]">
                {kind === 'project' ? 'Submit a project.' : 'Submit a blog post.'}
              </h2>
              <p className="text-xs text-[var(--bx-muted)]">
                {kind === 'project'
                  ? 'Share your tool or app. Approved builds go live in the Build x catalog with your @handle.'
                  : 'Write about what you built or learned. Approved posts appear on the Build x blog.'}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close submission modal"
              className="p-2 rounded-xl bg-[var(--bx-surface-subtle)] border border-[var(--bx-border)] text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors cursor-pointer shrink-0 active:scale-95"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Editorial Kind Switcher */}
          <div className="flex items-center gap-6 border-b border-[var(--bx-border)]" role="tablist" aria-label="Submission type">
            <button
              type="button"
              role="tab"
              aria-selected={kind === 'project'}
              onClick={() => setKind('project')}
              className={`relative pb-3 -mb-px inline-flex items-center gap-2 text-xs font-semibold tracking-wide border-b-2 transition-colors cursor-pointer ${
                kind === 'project'
                  ? 'text-[var(--bx-text)] border-[var(--bx-accent)]'
                  : 'text-[var(--bx-dim)] border-transparent hover:text-[var(--bx-text)]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Post Project</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={kind === 'blog'}
              onClick={() => setKind('blog')}
              className={`relative pb-3 -mb-px inline-flex items-center gap-2 text-xs font-semibold tracking-wide border-b-2 transition-colors cursor-pointer ${
                kind === 'blog'
                  ? 'text-[var(--bx-text)] border-[var(--bx-accent)]'
                  : 'text-[var(--bx-dim)] border-transparent hover:text-[var(--bx-text)]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Post Blog</span>
            </button>
          </div>

          <form onSubmit={handleSubmitGitHub} className="space-y-4">
            {kind === 'project' ? (
              <>
                <div>
                  <span className={LABEL_CLASS}>Category</span>
                  <div className="flex flex-wrap gap-1.5">
                    {PROJECT_CATEGORIES.map((cat) => {
                      const active = projCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setProjCategory(cat)}
                          className={`font-mono text-[11px] px-3 py-1 rounded-lg border transition-colors cursor-pointer active:scale-95 ${
                            active
                              ? 'border-[var(--bx-accent)] bg-[var(--bx-accent-soft)] text-[var(--bx-accent)] font-semibold'
                              : 'border-[var(--bx-border)] bg-[var(--bx-surface-subtle)] text-[var(--bx-muted)] hover:text-[var(--bx-text)]'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Project Name *</label>
                  <input
                    type="text"
                    required
                    value={projName}
                    onChange={(e) => setProjName(e.target.value)}
                    placeholder="e.g. Offline PDF Reader"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>One-Line Tagline *</label>
                  <input
                    type="text"
                    required
                    value={projTagline}
                    onChange={(e) => setProjTagline(e.target.value)}
                    placeholder="e.g. Simple terminal tool for managing local configs"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className={LABEL_CLASS}>Repository or Release URL *</label>
                    <input
                      type="url"
                      required
                      value={projRepoUrl}
                      onChange={(e) => setProjRepoUrl(e.target.value)}
                      placeholder="https://github.com/you/project"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Your Handle</label>
                    <input
                      type="text"
                      value={projAuthor}
                      onChange={(e) => setProjAuthor(e.target.value)}
                      placeholder="@username"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Platforms</label>
                  <div className="flex flex-wrap gap-1.5">
                    {PLATFORM_OPTIONS.map((os) => {
                      const active = projPlatforms.includes(os);
                      return (
                        <button
                          key={os}
                          type="button"
                          onClick={() => togglePlatform(os)}
                          className={`font-mono text-[11px] px-3 py-1 rounded-lg border transition-colors cursor-pointer active:scale-95 ${
                            active
                              ? 'border-[var(--bx-accent)] bg-[var(--bx-accent-soft)] text-[var(--bx-accent)] font-semibold'
                              : 'border-[var(--bx-border)] bg-[var(--bx-surface-subtle)] text-[var(--bx-muted)] hover:text-[var(--bx-text)]'
                          }`}
                        >
                          {os}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Install / Quick Command (Optional)</label>
                  <input
                    type="text"
                    value={projInstallCmd}
                    onChange={(e) => setProjInstallCmd(e.target.value)}
                    placeholder="git clone ... && ./install.sh"
                    className={`${INPUT_CLASS} font-mono text-xs`}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Summary &amp; Key Highlights *</label>
                  <textarea
                    rows={3}
                    required
                    value={projSummary}
                    onChange={(e) => setProjSummary(e.target.value)}
                    placeholder="What problem does it solve and what makes it useful?"
                    className={`${INPUT_CLASS} resize-none`}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <span className={LABEL_CLASS}>Category</span>
                  <div className="flex flex-wrap gap-1.5">
                    {BLOG_CATEGORIES.map((cat) => {
                      const active = blogCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setBlogCategory(cat)}
                          className={`font-mono text-[11px] px-3 py-1 rounded-lg border transition-colors cursor-pointer active:scale-95 ${
                            active
                              ? 'border-[var(--bx-accent)] bg-[var(--bx-accent-soft)] text-[var(--bx-accent)] font-semibold'
                              : 'border-[var(--bx-border)] bg-[var(--bx-surface-subtle)] text-[var(--bx-muted)] hover:text-[var(--bx-text)]'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Article Title *</label>
                  <input
                    type="text"
                    required
                    value={blogTitle}
                    onChange={(e) => setBlogTitle(e.target.value)}
                    placeholder="e.g. Building an offline voice assistant in Python"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className={LABEL_CLASS}>Author Handle *</label>
                    <input
                      type="text"
                      required
                      value={blogAuthor}
                      onChange={(e) => setBlogAuthor(e.target.value)}
                      placeholder="@username"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Project / Repo URL (Optional)</label>
                    <input
                      type="url"
                      value={blogProjectUrl}
                      onChange={(e) => setBlogProjectUrl(e.target.value)}
                      placeholder="https://github.com/you/project"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Tags (Comma-separated)</label>
                  <input
                    type="text"
                    value={blogTags}
                    onChange={(e) => setBlogTags(e.target.value)}
                    placeholder="e.g. Python, CLI, Architecture"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Short Excerpt *</label>
                  <input
                    type="text"
                    required
                    value={blogExcerpt}
                    onChange={(e) => setBlogExcerpt(e.target.value)}
                    placeholder="1–2 sentence summary shown on the blog card"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Article Body / Build Notes *</label>
                  <textarea
                    rows={4}
                    required
                    value={blogContent}
                    onChange={(e) => setBlogContent(e.target.value)}
                    placeholder="Share the architecture, decisions, or lessons learned..."
                    className={`${INPUT_CLASS} resize-y`}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Code or Command Snippet (Optional)</label>
                  <textarea
                    rows={2}
                    value={blogSnippet}
                    onChange={(e) => setBlogSnippet(e.target.value)}
                    placeholder="Optional command or short snippet"
                    className={`${INPUT_CLASS} font-mono text-xs resize-none`}
                  />
                </div>
              </>
            )}

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="submit"
                className="cred-tactile-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span>Submit via GitHub Review</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={mailtoUrl}
                className="cred-outline-btn inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[var(--bx-surface-subtle)] text-xs font-semibold text-[var(--bx-text)]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="cred-outline-btn inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[var(--bx-surface-subtle)] text-xs font-semibold text-[var(--bx-text)] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[var(--bx-accent)]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
);

SubmissionModal.displayName = 'SubmissionModal';
