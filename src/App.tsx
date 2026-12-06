import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Cpu,
  Layers,
  Moon,
  Send,
  Sun,
} from 'lucide-react';
import { useTheme } from './context/theme';
import {
  BUILDX_META,
  BUILDX_PRODUCTS,
  type BuildXProduct,
} from './data/productsData';
import { ProductModal } from './components/ProductModal';
import { BlogPage } from './pages/BlogPage';
import { DuotoneMagnifierIcon } from './components/CircuitPattern';
import { PixelWordmarkFooter } from './components/PixelWordmarkFooter';
import { assetUrl, stripBasePath, withBasePath } from './utils/assetUrl';

type CatalogFilter = 'all' | 'software' | 'hardware' | 'open-source';

function getStatusAccent(status: BuildXProduct['status']) {
  if (status === 'Open Source') {
    return {
      dot: 'bg-[#47c832] dark:bg-[#70e627]',
      badge: 'text-[#1ea012] dark:text-[#70e627] border-[#1ea012]/30 dark:border-[#70e627]/35 bg-[#1ea012]/8 dark:bg-[#70e627]/10',
    };
  }
  if (status === 'Public Release') {
    return {
      dot: 'bg-emerald-500',
      badge: 'text-emerald-700 dark:text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
    };
  }
  return {
    dot: 'bg-amber-400',
    badge: 'text-amber-700 dark:text-amber-300 border-amber-500/30 bg-amber-500/10',
  };
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? stripBasePath(window.location.pathname) : '/'
  );
  const [filter, setFilter] = useState<CatalogFilter>('all');
  const [query, setQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<BuildXProduct | null>(null);
  const [submitTopic, setSubmitTopic] = useState('Software / App');
  const [submitTitle, setSubmitTitle] = useState('');
  const [submitNote, setSubmitNote] = useState('');

  useEffect(() => {
    const onPopState = () => setPathname(stripBasePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isBlogRoute = pathname === '/blog' || pathname.startsWith('/blog/');
  const blogPostId = pathname.startsWith('/blog/')
    ? decodeURIComponent(pathname.slice('/blog/'.length).replace(/\/+$/, '')) || null
    : null;

  const navigate = (target: string) => {
    const [rawPath, hash] = target.split('#');
    const nextPath = rawPath || '/';
    const urlTarget = withBasePath(target);
    if (pathname !== nextPath) {
      window.history.pushState(null, '', urlTarget);
      setPathname(nextPath);
    } else if (hash) {
      window.history.replaceState(null, '', urlTarget);
    }

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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

  const handleSubmitIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitTitle.trim()) return;
    const subject = encodeURIComponent(`[Build x ${submitTopic}] ${submitTitle.trim()}`);
    const body = encodeURIComponent(
      `Category: ${submitTopic}
Project / Idea: ${submitTitle.trim()}

Details:
${submitNote.trim()}`
    );
    window.location.href = `mailto:${BUILDX_META.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[var(--bx-bg)] text-[var(--bx-text)] flex flex-col">
      {/* Simple Minimal Navbar */}
      <header className="sticky top-0 z-30 bg-[var(--bx-bg)]/90 backdrop-blur-md border-b border-[var(--bx-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <a
            href={withBasePath('/')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <img src={assetUrl('/logos/buildx.svg')} alt="Build x" className="w-6 h-6 object-contain" />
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

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20 space-y-16">
        {isBlogRoute ? (
          <BlogPage postId={blogPostId} onNavigate={navigate} />
        ) : (
          <>
            {/* Centered Editorial Hero */}
        <section className="text-center max-w-3xl mx-auto pt-4 sm:pt-8 space-y-6">
          <h1 className="font-pixel-head text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-[var(--bx-text)]">
            Building x{' '}
            <span className="text-[var(--bx-accent)]">
              that helps !!
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[var(--bx-muted)] max-w-xl mx-auto leading-relaxed">
            Apps, CLI utilities, and open-source hardware builds from Build x—ready to inspect and run.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
            <a
              href="#products"
              className="cred-tactile-btn inline-flex items-center gap-2 px-6 py-3 rounded-none text-xs sm:text-sm font-bold tracking-tight"
            >
              <span>Browse projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#submit"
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
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--bx-accent)] mb-1">
                  Projects
                </div>
                <h2 className="font-pixel-head text-2xl sm:text-3xl font-bold tracking-tight text-[var(--bx-text)]">
                  All builds.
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((product) => {
                const statusStyle = getStatusAccent(product.status);
                return (
                  <article
                    key={product.id}
                    onClick={() => setActiveProduct(product)}
                    className="group cred-card cred-card-hover rounded-none p-5 flex flex-col justify-between gap-5 cursor-pointer"
                  >
                    <div className="space-y-4">
                      {/* Top Header Bar */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-none overflow-hidden bg-white dark:bg-black border border-[var(--bx-border)] flex items-center justify-center p-1.5 shrink-0 group-hover:border-[var(--bx-accent)] transition-colors">
                            <img
                              src={assetUrl(product.logo)}
                              alt={product.name}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)] flex items-center gap-1">
                              {product.category === 'hardware' ? (
                                <Cpu className="w-3 h-3 text-[var(--bx-accent)] shrink-0" />
                              ) : (
                                <Layers className="w-3 h-3 text-[var(--bx-accent)] shrink-0" />
                              )}
                              <span className="truncate">{product.badge}</span>
                            </div>
                            <h3 className="text-lg font-bold tracking-tight text-[var(--bx-text)] truncate mt-0.5">
                              {product.name}
                            </h3>
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wide font-medium px-2 py-1 rounded-none border shrink-0 ${statusStyle.badge}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                          {product.status}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-[var(--bx-text)]">
                          {product.tagline}
                        </p>
                        <p className="text-xs text-[var(--bx-muted)] leading-relaxed line-clamp-3">
                          {product.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {product.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] px-2 py-0.5 rounded-none bg-[var(--bx-surface-subtle)] border border-[var(--bx-border)] text-[var(--bx-dim)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Sharp Footer Action */}
                    <div className="pt-3.5 border-t border-[var(--bx-border)] flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--bx-accent)] group-hover:translate-x-0.5 transition-transform">
                        <span>Details</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>

                      {product.repoUrl ? (
                        <a
                          href={product.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-none bg-[var(--bx-surface-subtle)] hover:bg-[#70e627] hover:text-black hover:border-[#70e627] border border-[var(--bx-border)] text-xs font-semibold text-[var(--bx-text)] transition-colors"
                        >
                          <span>{product.actionLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-none bg-[var(--bx-surface-subtle)] border border-[var(--bx-border)] text-xs font-semibold text-[var(--bx-muted)]">
                          {product.actionLabel}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* CRED-Style High-Contrast Spotlight Submit Card */}
        <section
          id="submit"
          className="rounded-none bg-[var(--bx-spotlight-bg)] text-[var(--bx-spotlight-text)] border border-[var(--bx-spotlight-border)] p-6 sm:p-8 lg:p-10 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <img
                src={assetUrl('/illustrations/submit-isometric.png')}
                alt="Isometric build crate with code and hardware gear"
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain select-none"
              />
              <h2 className="font-pixel-head text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08]">
                Have a project or idea?
              </h2>
              <p className="text-sm text-[var(--bx-spotlight-muted)] leading-relaxed">
                Share a software tool or hardware build you made, or suggest something useful to build.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <img
                  src={assetUrl('/hero_avatar.png')}
                  alt={BUILDX_META.founderHandle}
                  className="w-10 h-10 rounded-full object-cover object-top border border-[var(--bx-spotlight-border)]"
                />
                <div className="text-xs">
                  <div className="font-semibold">Maintained by @{BUILDX_META.founderHandle}</div>
                  <div className="text-xs font-medium text-[var(--bx-spotlight-muted)]">
                    {BUILDX_META.email}
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmitIdea} className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--bx-spotlight-muted)] mb-1.5">
                    Category
                  </label>
                  <select
                    value={submitTopic}
                    onChange={(e) => setSubmitTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-none bg-[var(--bx-spotlight-surface)] border border-[var(--bx-spotlight-border)] text-sm text-[var(--bx-spotlight-text)] focus:outline-none focus:border-[#47c832]"
                  >
                    <option value="Software / App">Software / App</option>
                    <option value="Hardware / Robotics">Hardware / Robotics</option>
                    <option value="CLI / Tool">CLI / Tool</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--bx-spotlight-muted)] mb-1.5">
                    Project or Idea Name
                  </label>
                  <input
                    type="text"
                    required
                    value={submitTitle}
                    onChange={(e) => setSubmitTitle(e.target.value)}
                    placeholder="e.g. Offline PDF Reader"
                    className="w-full px-3.5 py-2.5 rounded-none bg-[var(--bx-spotlight-surface)] border border-[var(--bx-spotlight-border)] text-sm text-[var(--bx-spotlight-text)] placeholder:text-[var(--bx-spotlight-muted)]/60 focus:outline-none focus:border-[#47c832]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--bx-spotlight-muted)] mb-1.5">
                  How does it help? (Link or short summary)
                </label>
                <textarea
                  rows={3}
                  value={submitNote}
                  onChange={(e) => setSubmitNote(e.target.value)}
                  placeholder="Share repo/demo link or describe the problem it solves..."
                  className="w-full px-3.5 py-2.5 rounded-none bg-[var(--bx-spotlight-surface)] border border-[var(--bx-spotlight-border)] text-sm text-[var(--bx-spotlight-text)] placeholder:text-[var(--bx-spotlight-muted)]/60 focus:outline-none focus:border-[#47c832] resize-none"
                />
              </div>

              <button
                type="submit"
                className="cred-tactile-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send to Build x</span>
              </button>
            </form>
          </div>
        </section>
          </>
        )}
      </main>

      <PixelWordmarkFooter />

      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </div>
  );
}

export default App;
