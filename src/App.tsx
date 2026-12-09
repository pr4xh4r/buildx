import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Layers,
  Mail,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { useTheme } from './context/theme';
import {
  BUILDX_META,
  BUILDX_PRODUCTS,
} from './data/productsData';
import { SubmissionModal } from './components/SubmissionModal';
import { BlogPage } from './pages/BlogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { DuotoneMagnifierIcon } from './components/CircuitPattern';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './components/Icons';
import { PixelMosaicEdge, PixelSproutIcon } from './components/PixelNatureAccents';
import { PixelNaturePhysics } from './components/PixelNaturePhysics';
import { PixelWordmarkFooter } from './components/PixelWordmarkFooter';
import { assetUrl, stripBasePath, withBasePath } from './utils/assetUrl';
import {
  buildGitHubSubmissionUrl,
  buildMailtoSubmissionUrl,
  formatBlogSubmission,
  formatProjectSubmission,
  type SubmissionKind,
} from './utils/submission';

type CatalogFilter = 'all' | 'software' | 'hardware' | 'open-source';

const PROJECT_CATEGORIES = ['Software / App', 'CLI / Tool', 'Mobile App', 'Hardware / Robotics'] as const;
const BLOG_CATEGORIES = ['Community', 'Engineering', 'Notes'] as const;

const SubmitSection = memo(function SubmitSection({
  natureBg,
  onOpenEditor,
}: {
  natureBg: string;
  onOpenEditor: (kind: SubmissionKind, name: string, notes: string) => void;
}) {
  const [kind, setKind] = useState<SubmissionKind>('project');
  const [submitTopic, setSubmitTopic] = useState<string>(PROJECT_CATEGORIES[0]);
  const [submitTitle, setSubmitTitle] = useState('');
  const [submitUrl, setSubmitUrl] = useState('');
  const [submitHandle, setSubmitHandle] = useState('');
  const [submitNote, setSubmitNote] = useState('');
  const [copied, setCopied] = useState(false);

  const handleKindChange = (next: SubmissionKind) => {
    setKind(next);
    setSubmitTopic(next === 'project' ? PROJECT_CATEGORIES[0] : BLOG_CATEGORIES[0]);
  };

  const formatted =
    kind === 'project'
      ? formatProjectSubmission({
          name: submitTitle,
          tagline: submitNote.split('\n')[0] || submitTitle,
          category: submitTopic,
          repoUrl: submitUrl,
          authorHandle: submitHandle,
          platforms: [],
          installCommand: '',
          summary: submitNote,
        })
      : formatBlogSubmission({
          title: submitTitle,
          category:
            submitTopic === 'Engineering' || submitTopic === 'Notes' ? submitTopic : 'Community',
          authorHandle: submitHandle,
          projectUrl: submitUrl,
          tags: '',
          excerpt: submitNote.split('\n')[0] || submitTitle,
          content: submitNote,
          codeSnippet: '',
        });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitTitle.trim()) return;
    const url = buildGitHubSubmissionUrl(kind, formatted.issueTitle, formatted.body);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = () => {
    if (!submitTitle.trim() && !submitNote.trim()) return;
    navigator.clipboard.writeText(`${formatted.issueTitle}\n\n${formatted.body}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const mailtoUrl = buildMailtoSubmissionUrl(formatted.emailSubject, formatted.body);
  const categories = kind === 'project' ? PROJECT_CATEGORIES : BLOG_CATEGORIES;

  return (
    <section
      id="submit"
      className="cred-card rounded-none p-6 sm:p-8 lg:p-10 relative overflow-hidden"
    >
      <img
        src={natureBg}
        alt=""
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-bottom [image-rendering:pixelated]"
      />
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 submit-card-nature-veil" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <img
            src={assetUrl('/illustrations/submit-isometric.png')}
            alt="Pixel-art seed crate with code terminal, gear, and sprouts"
            loading="lazy"
            decoding="async"
            className="w-24 h-24 sm:w-28 sm:h-28 object-contain select-none [image-rendering:pixelated]"
          />

          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-none border border-[var(--bx-border)] bg-[var(--bx-surface-subtle)] text-[var(--bx-accent)]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>01 Submit · 02 Review · 03 Publish</span>
            </div>

            <h2 className="font-pixel-head text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08] text-[var(--bx-text)]">
              Post a project or blog.
            </h2>

            <p className="text-sm text-[var(--bx-muted)] leading-relaxed">
              Share a build you shipped or write an engineering note. Submissions are reviewed by Build x before going live with your @handle.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <img
              src={assetUrl('/hero_avatar.png')}
              alt={BUILDX_META.founderHandle}
              loading="lazy"
              decoding="async"
              className="w-10 h-10 rounded-full object-cover object-top border border-[var(--bx-border)]"
            />
            <div className="text-xs">
              <div className="font-semibold text-[var(--bx-text)]">
                Reviewed by @{BUILDX_META.founderHandle}
              </div>
              <div className="text-xs font-medium text-[var(--bx-muted)]">
                {BUILDX_META.email}
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmitReview} className="lg:col-span-7 space-y-5">
          {/* Editorial Tab Bar */}
          <div className="flex items-end justify-between gap-4 border-b border-[var(--bx-border)]">
            <div className="flex items-center gap-6" role="tablist" aria-label="Submission type">
              <button
                type="button"
                role="tab"
                aria-selected={kind === 'project'}
                onClick={() => handleKindChange('project')}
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
                onClick={() => handleKindChange('blog')}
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

            <button
              type="button"
              onClick={() => onOpenEditor(kind, submitTitle, submitNote)}
              className="pb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--bx-muted)] hover:text-[var(--bx-accent)] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Full editor</span>
            </button>
          </div>

          {/* Clean Category Chips */}
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-2">
              Category
            </span>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => {
                const active = submitTopic === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSubmitTopic(cat)}
                    className={`font-mono text-[11px] px-3 py-1.5 rounded-none border transition-colors cursor-pointer ${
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-1.5">
                {kind === 'project' ? 'Project Name *' : 'Article Title *'}
              </label>
              <input
                type="text"
                required
                value={submitTitle}
                onChange={(e) => setSubmitTitle(e.target.value)}
                placeholder={
                  kind === 'project' ? 'e.g. Offline PDF Reader' : 'e.g. How we stream encrypted files'
                }
                className="w-full px-3.5 py-2.5 rounded-none bg-[var(--bx-bg)] border border-[var(--bx-border)] text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:border-[var(--bx-accent)]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-1.5">
                Your @handle
              </label>
              <input
                type="text"
                value={submitHandle}
                onChange={(e) => setSubmitHandle(e.target.value)}
                placeholder="@username"
                className="w-full px-3.5 py-2.5 rounded-none bg-[var(--bx-bg)] border border-[var(--bx-border)] text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:border-[var(--bx-accent)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-1.5">
              {kind === 'project' ? 'Repository or Release URL' : 'Related Project URL (Optional)'}
            </label>
            <input
              type="url"
              value={submitUrl}
              onChange={(e) => setSubmitUrl(e.target.value)}
              placeholder="https://github.com/you/project"
              className="w-full px-3.5 py-2.5 rounded-none bg-[var(--bx-bg)] border border-[var(--bx-border)] text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:border-[var(--bx-accent)]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] mb-1.5">
              {kind === 'project' ? 'How does it help? (Summary)' : 'Article notes / Summary'}
            </label>
            <textarea
              rows={3}
              value={submitNote}
              onChange={(e) => setSubmitNote(e.target.value)}
              placeholder={
                kind === 'project'
                  ? 'Describe the problem it solves, supported platforms, or install command...'
                  : 'Share your draft notes, key takeaways, or architecture...'
              }
              className="w-full px-3.5 py-2.5 rounded-none bg-[var(--bx-bg)] border border-[var(--bx-border)] text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:border-[var(--bx-accent)] resize-none"
            />
          </div>

          <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-2.5">
            <button
              type="submit"
              className="cred-tactile-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none text-xs sm:text-sm font-bold cursor-pointer"
            >
              <span>Submit via GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              <a
                href={mailtoUrl}
                className="cred-outline-btn flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-none bg-[var(--bx-surface-subtle)] text-xs font-semibold text-[var(--bx-text)]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="cred-outline-btn flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-none bg-[var(--bx-surface-subtle)] text-xs font-semibold text-[var(--bx-text)] cursor-pointer"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[var(--bx-accent)]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
});

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? stripBasePath(window.location.pathname) : '/'
  );
  const [filter, setFilter] = useState<CatalogFilter>('all');
  const [query, setQuery] = useState('');
  const [submitModal, setSubmitModal] = useState<{
    open: boolean;
    kind: SubmissionKind;
    name: string;
    notes: string;
  }>({ open: false, kind: 'project', name: '', notes: '' });

  useEffect(() => {
    const onPopState = () => setPathname(stripBasePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isBlogRoute = pathname === '/blog' || pathname.startsWith('/blog/');
  const blogPostId = pathname.startsWith('/blog/')
    ? decodeURIComponent(pathname.slice('/blog/'.length).replace(/\/+$/, '')) || null
    : null;

  const productSlug = pathname.startsWith('/x/')
    ? decodeURIComponent(pathname.slice('/x/'.length).replace(/\/+$/, '')) || null
    : null;
  const selectedProduct = productSlug
    ? BUILDX_PRODUCTS.find((p) => p.id === productSlug) ?? null
    : null;

  const navigate = useCallback((target: string) => {
    const [rawPath, hash] = target.split('#');
    const nextPath = rawPath || '/';
    const urlTarget = withBasePath(target);
    setPathname((prev) => {
      if (prev !== nextPath) {
        window.history.pushState(null, '', urlTarget);
        return nextPath;
      }
      if (hash) {
        window.history.replaceState(null, '', urlTarget);
      }
      return prev;
    });

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openSubmitEditor = useCallback((kind: SubmissionKind, name: string, notes: string) => {
    setSubmitModal({ open: true, kind, name, notes });
  }, []);
  const closeSubmitEditor = useCallback(
    () => setSubmitModal((prev) => ({ ...prev, open: false })),
    []
  );

  const counts = useMemo(
    () => ({
      all: BUILDX_PRODUCTS.length,
      software: BUILDX_PRODUCTS.filter((p) => p.category === 'software').length,
      hardware: BUILDX_PRODUCTS.filter((p) => p.category === 'hardware').length,
      openSource: BUILDX_PRODUCTS.filter((p) => p.status === 'Open Source').length,
    }),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BUILDX_PRODUCTS.filter((item) => {
      const filterMatch =
        filter === 'all'
          ? true
          : filter === 'open-source'
            ? item.status === 'Open Source'
            : item.category === filter;
      if (!filterMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  const natureBg = assetUrl(
    theme === 'dark' ? '/backgrounds/nature-night.webp' : '/backgrounds/nature-day.webp'
  );

  return (
    <div className="min-h-screen bg-[var(--bx-bg)] text-[var(--bx-text)] flex flex-col relative">
      {!isBlogRoute && !selectedProduct && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-14 sm:h-[380px] md:h-[430px] lg:h-[460px] overflow-hidden"
        >
          <div className="relative w-full aspect-[16/11] sm:aspect-auto sm:h-full">
            <img
              src={natureBg}
              alt=""
              decoding="async"
              className="w-full h-full object-cover object-top [image-rendering:pixelated]"
            />
            <PixelNaturePhysics variant="hero" theme={theme} className="absolute inset-0" />
            <div className="absolute inset-0 hero-nature-veil" />
            <PixelMosaicEdge edge="bottom" className="absolute inset-x-0 bottom-0" />
          </div>
        </div>
      )}
      {/* Simple Minimal Navbar */}
      <header className="sticky top-0 z-30 bg-[var(--bx-bg)]/95 border-b border-[var(--bx-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <a
            href={withBasePath('/')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <img src={assetUrl('/logos/buildx.svg')} alt="Build x" decoding="async" className="w-6 h-6 object-contain" />
            <span className="font-mono font-bold text-base tracking-tight text-[var(--bx-text)]">
              {BUILDX_META.name}
            </span>
          </a>

          <div className="flex items-center gap-5 sm:gap-6">
            <nav className="flex items-center gap-5 text-xs font-medium text-[var(--bx-muted)]">
              <a
                href={withBasePath('/#products')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/#products');
                }}
                className="hover:text-[var(--bx-text)] transition-colors"
              >
                Products
              </a>
              <a
                href={withBasePath('/blog')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/blog');
                }}
                className={`transition-colors ${
                  isBlogRoute
                    ? 'text-[var(--bx-accent)] font-semibold'
                    : 'hover:text-[var(--bx-text)]'
                }`}
              >
                Blog
              </a>
              <a
                href={withBasePath('/#submit')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/#submit');
                }}
                className="hover:text-[var(--bx-text)] transition-colors"
              >
                Submit
              </a>
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="p-2 rounded-full border border-[var(--bx-border)] text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20 space-y-16">
        {isBlogRoute ? (
          <BlogPage postId={blogPostId} onNavigate={navigate} />
        ) : selectedProduct ? (
          <ProductDetailPage key={selectedProduct.id} product={selectedProduct} onNavigate={navigate} />
        ) : (
          <>
            {/* Centered Editorial Hero */}
        <section className="text-center max-w-3xl mx-auto pt-4 sm:pt-8 space-y-6">
          <div className="flex justify-center">
            <PixelSproutIcon className="w-7 h-7" />
          </div>
          <h1 className="font-pixel-head text-[1.95rem] sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-[var(--bx-text)]">
            Building{' '}
            <span className="text-[var(--bx-accent)]">x</span>{' '}
            that helps !!
          </h1>

          <p className="text-sm sm:text-base text-[var(--bx-muted)] max-w-xl mx-auto leading-relaxed">
            Apps, CLI utilities, and open-source tools from Build x—ready to inspect and run.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
            <a
              href={withBasePath('/#products')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/#products');
              }}
              className="cred-tactile-btn inline-flex items-center gap-2 px-6 py-3 rounded-none text-xs sm:text-sm font-bold tracking-tight"
            >
              <span>Browse x</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={withBasePath('/#submit')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/#submit');
              }}
              className="cred-outline-btn inline-flex items-center gap-2 px-5 py-3 rounded-none bg-[var(--bx-surface)] text-xs sm:text-sm font-semibold text-[var(--bx-text)]"
            >
              <span>Submit an idea</span>
            </a>
          </div>
        </section>

        {/* Projects Catalog + Minimal Filter Tabs */}
        <section id="products" className="space-y-6">
          <div className="flex flex-col gap-5 border-b border-[var(--bx-border)] pb-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-pixel-head text-2xl sm:text-3xl font-bold tracking-tight text-[var(--bx-text)]">
                  All x
                </h2>
              </div>

              {/* Sharp Search Input */}
              <div className="relative w-full sm:w-72">
                <DuotoneMagnifierIcon className="w-4 h-4 text-[var(--bx-text)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search builds, stack..."
                  className="w-full pl-10 pr-4 py-2 rounded-none bg-[var(--bx-surface)] border border-[var(--bx-border)] text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:border-[var(--bx-accent)] transition-colors"
                />
              </div>
            </div>

            {/* Clean Minimal Text Tabs */}
            <div className="flex flex-wrap items-center gap-6">
              {(
                [
                  { id: 'all', label: 'All', count: counts.all },
                  { id: 'software', label: 'Software', count: counts.software },
                  { id: 'hardware', label: 'Hardware', count: counts.hardware },
                  { id: 'open-source', label: 'Open Source', count: counts.openSource },
                ] as const
              ).map((tab) => {
                if (tab.id !== 'all' && tab.count === 0) return null;
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative pb-2 -mb-5 text-xs font-semibold tracking-wide transition-colors cursor-pointer flex items-center gap-2 border-b-2 ${
                      isActive
                        ? 'text-[var(--bx-text)] border-[var(--bx-accent)]'
                        : 'text-[var(--bx-dim)] border-transparent hover:text-[var(--bx-text)]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="text-[11px] font-medium opacity-65">{tab.count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="cred-card rounded-none p-12 text-center space-y-3">
              <p className="font-pixel-head text-xl font-bold text-[var(--bx-text)]">No matching builds found.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
                className="text-xs font-semibold text-[var(--bx-accent)] hover:underline cursor-pointer"
              >
                Reset filters →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredProducts.map((product) => {
                const logoSrc = theme === 'dark' && product.logoDark ? product.logoDark : product.logo;
                const detailHref = withBasePath(`/x/${product.id}`);
                return (
                  <article
                    key={product.id}
                    onClick={() => navigate(`/x/${product.id}`)}
                    className="group cred-card cred-card-hover rounded-none p-5 sm:p-6 flex flex-col justify-between gap-6 cursor-pointer"
                  >
                    <div className="space-y-4">
                      {/* Header: Icon + Name + Quiet Mono Spec + Plain Status */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="w-11 h-11 rounded-none overflow-hidden bg-white dark:bg-black border border-[var(--bx-border)] flex items-center justify-center p-1.5 shrink-0">
                            <img
                              src={assetUrl(logoSrc)}
                              alt={product.name}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-lg font-bold tracking-tight text-[var(--bx-text)] truncate">
                              {product.name}
                            </h3>
                            <p className="font-mono text-[11px] text-[var(--bx-dim)] truncate">
                              {product.cardMeta}
                            </p>
                          </div>
                        </div>

                        <span className="font-mono text-[11px] text-[var(--bx-accent)] font-medium shrink-0">
                          {product.status}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-sm font-medium text-[var(--bx-text)]">
                          {product.tagline}
                        </p>
                        <p className="text-xs text-[var(--bx-muted)] leading-relaxed line-clamp-3">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Clean Footer Strip */}
                    <div className="pt-3.5 border-t border-[var(--bx-border)] flex items-center justify-between gap-3 text-xs">
                      <code className="font-mono text-[11px] text-[var(--bx-muted)] truncate">
                        {product.cardCommand}
                      </code>

                      <div className="flex items-center gap-3 shrink-0">
                        {product.repoUrl && (
                          <a
                            href={product.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--bx-muted)] hover:text-[var(--bx-text)] transition-colors"
                          >
                            <span>{product.actionLabel}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                        <a
                          href={detailHref}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            navigate(`/x/${product.id}`);
                          }}
                          className="inline-flex items-center gap-1 font-semibold text-[var(--bx-text)] group-hover:text-[var(--bx-accent)] transition-colors"
                        >
                          <span>Specs</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <SubmitSection natureBg={natureBg} onOpenEditor={openSubmitEditor} />
          </>
        )}
      </main>

      <footer className="relative overflow-hidden bg-[var(--bx-bg)]">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[250px] sm:inset-0 sm:h-full"
        >
          <img
            src={natureBg}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-bottom [image-rendering:pixelated]"
          />
          <PixelNaturePhysics variant="footer" theme={theme} className="absolute inset-0" />
        </div>
        <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 footer-nature-veil" />
        <PixelMosaicEdge edge="top" className="relative z-10" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-none bg-white/85 dark:bg-black/75 border border-black/10 dark:border-white/15 text-[var(--bx-muted)]">
            <span className="font-mono font-semibold text-[var(--bx-text)]">{BUILDX_META.name}</span>
            <span aria-hidden="true" className="text-[var(--bx-dim)]">·</span>
            <span>{BUILDX_META.tagline}</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={BUILDX_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Build x on GitHub"
              className="p-2 rounded-none bg-white/85 dark:bg-black/75 border border-black/10 dark:border-white/15 text-[var(--bx-text)] hover:text-[var(--bx-accent)] hover:border-[var(--bx-accent)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={BUILDX_META.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Build x on X"
              className="p-2 rounded-none bg-white/85 dark:bg-black/75 border border-black/10 dark:border-white/15 text-[var(--bx-text)] hover:text-[var(--bx-accent)] hover:border-[var(--bx-accent)] transition-colors"
            >
              <TwitterIcon className="w-4 h-4" />
            </a>
            <a
              href={BUILDX_META.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Build x on LinkedIn"
              className="p-2 rounded-none bg-white/85 dark:bg-black/75 border border-black/10 dark:border-white/15 text-[var(--bx-text)] hover:text-[var(--bx-accent)] hover:border-[var(--bx-accent)] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${BUILDX_META.email}`}
              aria-label="Email Build x"
              className="p-2 rounded-none bg-white/85 dark:bg-black/75 border border-black/10 dark:border-white/15 text-[var(--bx-text)] hover:text-[var(--bx-accent)] hover:border-[var(--bx-accent)] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="relative z-10">
          <PixelWordmarkFooter />
        </div>
      </footer>

      <SubmissionModal
        open={submitModal.open}
        initialKind={submitModal.kind}
        initialName={submitModal.name}
        initialNotes={submitModal.notes}
        onClose={closeSubmitEditor}
      />
    </div>
  );
}

export default App;
