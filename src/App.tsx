import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Layers,
  Mail,
  Menu,
  Moon,
  Plus,
  Sun,
  X,
} from 'lucide-react';
import { useTheme } from './context/theme';
import { BUILDX_POSTS } from './data/blogData';
import {
  BUILDX_META,
  BUILDX_PRODUCTS,
} from './data/productsData';
import { SubmissionModal } from './components/SubmissionModal';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { DuotoneMagnifierIcon } from './components/CircuitPattern';
import { HeroPixelGrid } from './components/HeroPixelGrid';
import { MagneticLogoX } from './components/MagneticLogoX';
import { FooterWalker, SittingMascot } from './components/MiniMascot';
import { SegmentedControl } from './components/SegmentedControl';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './components/Icons';
import { assetUrl, stripBasePath, withBasePath } from './utils/assetUrl';
import { handleSpotlightEnter, handleSpotlightMove } from './utils/spotlight';
import { type SubmissionKind } from './utils/submission';

type CatalogFilter = 'all' | 'software' | 'hardware' | 'open-source';

const LatestBlogSection = memo(function LatestBlogSection({
  onNavigate,
}: {
  onNavigate: (path: string) => void;
}) {
  const latestPosts = BUILDX_POSTS.slice(0, 3);
  if (latestPosts.length === 0) return null;

  return (
    <section id="blog" className="space-y-6">
      <div className="flex items-end justify-between gap-4 border-b border-[var(--bx-border)] pb-4">
        <h2 className="font-pixel-head text-2xl sm:text-3xl font-bold tracking-tight text-[var(--bx-text)]">
          Latest blog
        </h2>
        <a
          href={withBasePath('/blog')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bx-muted)] hover:text-[var(--bx-accent)] transition-colors shrink-0"
        >
          <span>View all posts</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div
        className={`grid grid-cols-1 gap-4 ${
          latestPosts.length >= 3
            ? 'md:grid-cols-3'
            : latestPosts.length === 2
              ? 'md:grid-cols-2'
              : ''
        }`}
      >
        {latestPosts.map((post) => {
          const href = withBasePath(`/blog/${post.id}`);
          return (
            <article
              key={post.id}
              onPointerEnter={handleSpotlightEnter}
              onPointerMove={handleSpotlightMove}
              onClick={() => onNavigate(`/blog/${post.id}`)}
              className="cred-card cred-card-hover spotlight-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 cursor-pointer group"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  {post.logo && (
                    <div
                      className="w-11 h-11 rounded-xl overflow-hidden bg-white border border-[var(--bx-border)] flex items-center justify-center p-1.5 shrink-0 shadow-xs"
                      style={{ viewTransitionName: `blog-logo-${post.id}` }}
                    >
                      <img
                        src={assetUrl(post.logo)}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3
                      className="text-base sm:text-lg font-bold tracking-tight leading-snug text-[var(--bx-text)] group-hover:text-[var(--bx-accent)] transition-colors"
                      style={{ viewTransitionName: `blog-title-${post.id}` }}
                    >
                      {post.title}
                    </h3>
                    <p className="text-xs text-[var(--bx-dim)]">
                      {post.publishedAt} · {post.readTime}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[var(--bx-muted)] leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-[var(--bx-border)] text-xs">
                <span className="font-medium text-[var(--bx-muted)]">
                  {post.category}
                </span>

                <a
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onNavigate(`/blog/${post.id}`);
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--bx-text)] group-hover:text-[var(--bx-accent)] transition-colors shrink-0"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
});

const SubmitBanner = memo(function SubmitBanner({
  onOpenEditor,
}: {
  onOpenEditor: (kind: SubmissionKind, name: string, notes: string) => void;
}) {
  return (
    <section
      id="submit"
      onPointerEnter={handleSpotlightEnter}
      onPointerMove={handleSpotlightMove}
      className="cred-card spotlight-card rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      <div className="space-y-2 max-w-xl">
        <h2 className="font-pixel-head text-2xl sm:text-3xl font-bold tracking-tight leading-[1.1] text-[var(--bx-text)]">
          Have an idea? Submit a build.
        </h2>
        <p className="text-sm text-[var(--bx-muted)] leading-relaxed">
          Share a tool you made or send a post idea. We review everything before it goes up.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => onOpenEditor('project', '', '')}
          className="cred-tactile-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
        >
          <Layers className="w-4 h-4" />
          <span>Submit a project</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenEditor('blog', '', '')}
          className="cred-outline-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--bx-surface-elevated)] text-xs sm:text-sm font-semibold text-[var(--bx-text)] cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>Write a post</span>
        </button>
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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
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

  const isHomeRoute = pathname === '/' || pathname === '/index.html';
  const isBlogRoute = pathname === '/blog' || pathname.startsWith('/blog/');
  const isContactRoute = pathname === '/contact' || pathname === '/contact/';
  const blogPostId = pathname.startsWith('/blog/')
    ? decodeURIComponent(pathname.slice('/blog/'.length).replace(/\/+$/, '')) || null
    : null;

  const productSlug = pathname.startsWith('/x/')
    ? decodeURIComponent(pathname.slice('/x/'.length).replace(/\/+$/, '')) || null
    : null;
  const selectedProduct = productSlug
    ? BUILDX_PRODUCTS.find((p) => p.id === productSlug) ?? null
    : null;
  const isNotFound = !isHomeRoute && !isBlogRoute && !isContactRoute && !selectedProduct;

  useEffect(() => {
    if (isContactRoute) {
      document.title = `Contact — ${BUILDX_META.name}`;
    } else if (isBlogRoute) {
      if (blogPostId) {
        const post = BUILDX_POSTS.find((p) => p.id === blogPostId);
        document.title = post
          ? `${post.title} — ${BUILDX_META.name}`
          : `Article not found — ${BUILDX_META.name}`;
      } else {
        document.title = `Blog — ${BUILDX_META.name}`;
      }
    } else if (selectedProduct) {
      document.title = `${selectedProduct.name} — ${BUILDX_META.name}`;
    } else if (isNotFound) {
      document.title = `Page not found — ${BUILDX_META.name}`;
    } else {
      document.title = `${BUILDX_META.name} — Products & Open Builds That Help`;
    }
  }, [blogPostId, isBlogRoute, isContactRoute, isNotFound, selectedProduct]);

  const navigate = useCallback((target: string) => {
    setMobileNavOpen(false);
    const [rawPath, hash] = target.split('#');
    const nextPath = rawPath || '/';
    const urlTarget = withBasePath(target);

    const applyUpdate = () => {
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
    };

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isRouteChange = stripBasePath(window.location.pathname) !== nextPath;

    if (isRouteChange && !prefersReduced && typeof docWithVT.startViewTransition === 'function') {
      docWithVT.startViewTransition(() => {
        flushSync(applyUpdate);
      });
    } else {
      applyUpdate();
    }

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: isRouteChange ? 'instant' : 'smooth' });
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

  return (
    <div className="min-h-screen bg-[var(--bx-bg)] text-[var(--bx-text)] flex flex-col relative">
      {/* Frosted iOS-style Navigation Bar */}
      <header className="sticky top-0 z-30 ios-glass-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Brand Mark */}
          <a
            href={withBasePath('/')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <img
              src={assetUrl('/logos/buildx.svg')}
              alt="Build x"
              decoding="async"
              className="w-6 h-6 object-contain transition-transform duration-150 group-hover:scale-105"
            />
            <span className="font-sans font-extrabold text-[1.02rem] tracking-[-0.03em] text-[var(--bx-text)]">
              {BUILDX_META.name}
            </span>
          </a>

          {/* Center: Clean Pill Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 text-[13px] font-medium"
          >
            <a
              href={withBasePath('/#products')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/#products');
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                isHomeRoute || selectedProduct
                  ? 'text-[var(--bx-text)] bg-[var(--bx-surface-subtle)] font-semibold'
                  : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:bg-[var(--bx-surface-subtle)]'
              }`}
            >
              Products
            </a>
            <a
              href={withBasePath('/blog')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/blog');
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                isBlogRoute
                  ? 'text-[var(--bx-text)] bg-[var(--bx-surface-subtle)] font-semibold'
                  : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:bg-[var(--bx-surface-subtle)]'
              }`}
            >
              Blog
            </a>
            <a
              href={withBasePath('/contact')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                isContactRoute
                  ? 'text-[var(--bx-text)] bg-[var(--bx-surface-subtle)] font-semibold'
                  : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:bg-[var(--bx-surface-subtle)]'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Right: Actions + Primary Submit CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={BUILDX_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Build x on GitHub"
              className="hidden sm:inline-flex p-2 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-elevated)]/70 text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors active:scale-95"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="p-2 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-elevated)]/70 text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors cursor-pointer active:scale-95"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                openSubmitEditor('project', '', '');
              }}
              className="hidden sm:inline-flex cred-tactile-btn items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Submit</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileNavOpen}
              className="md:hidden p-2 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-elevated)]/70 text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors cursor-pointer active:scale-95"
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Frosted Dropdown Menu */}
        {mobileNavOpen && (
          <div className="md:hidden border-t border-[var(--bx-border)] bg-[var(--bx-bg)]/95 backdrop-blur-xl">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
              <a
                href={withBasePath('/#products')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/#products');
                }}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isHomeRoute || selectedProduct
                    ? 'bg-[var(--bx-surface-subtle)] text-[var(--bx-text)]'
                    : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:bg-[var(--bx-surface-subtle)]'
                }`}
              >
                Products
              </a>
              <a
                href={withBasePath('/blog')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/blog');
                }}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isBlogRoute
                    ? 'bg-[var(--bx-surface-subtle)] text-[var(--bx-text)]'
                    : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:bg-[var(--bx-surface-subtle)]'
                }`}
              >
                Blog
              </a>
              <a
                href={withBasePath('/contact')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isContactRoute
                    ? 'bg-[var(--bx-surface-subtle)] text-[var(--bx-text)]'
                    : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:bg-[var(--bx-surface-subtle)]'
                }`}
              >
                Contact
              </a>

              <div className="pt-2 mt-1 border-t border-[var(--bx-border)] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false);
                    openSubmitEditor('project', '', '');
                  }}
                  className="cred-tactile-btn flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Submit a build</span>
                </button>
                <a
                  href={BUILDX_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Build x on GitHub"
                  className="p-2.5 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-subtle)] text-[var(--bx-text)]"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {isHomeRoute && (
        <section className="relative w-full overflow-hidden">
          <HeroPixelGrid />
          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16 text-center space-y-5">
            <h1 className="font-pixel-head text-[2.25rem] sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-[-0.04em] leading-[1.06] text-[var(--bx-text)]">
              Building{' '}
              <MagneticLogoX className="h-[1.12em] w-[1.12em] -mx-[0.08em] align-[-0.18em] select-none" />{' '}
              that helps.
            </h1>

            <p className="text-sm sm:text-base text-[var(--bx-muted)] max-w-lg mx-auto leading-relaxed">
              Simple apps, CLI tools, and open-source projects made by Build x.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4 sm:pt-5">
              <a
                href={withBasePath('/#products')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/#products');
                }}
                className="cred-tactile-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold tracking-tight"
              >
                <span>Browse x</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <div className="relative inline-flex">
                <a
                  href={withBasePath('/#submit')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/#submit');
                  }}
                  className="cred-outline-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/85 dark:bg-white/[0.08] backdrop-blur-md text-sm font-semibold text-[var(--bx-text)]"
                >
                  <span>Submit an idea</span>
                </a>
                <SittingMascot />
              </div>
            </div>
          </div>
        </section>
      )}

      <main id="top" className={`relative flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 ${isHomeRoute ? 'pt-12 sm:pt-14' : 'pt-10 sm:pt-14'} pb-20 space-y-16`}>
        {isBlogRoute ? (
          <BlogPage postId={blogPostId} onNavigate={navigate} />
        ) : isContactRoute ? (
          <ContactPage onNavigate={navigate} />
        ) : selectedProduct ? (
          <ProductDetailPage key={selectedProduct.id} product={selectedProduct} onNavigate={navigate} />
        ) : isNotFound ? (
          <div className="max-w-xl mx-auto cred-card rounded-2xl p-10 text-center space-y-4">
            <h1 className="font-pixel-head text-2xl font-bold text-[var(--bx-text)]">
              Page not found.
            </h1>
            <p className="text-sm text-[var(--bx-muted)]">
              The page you are looking for does not exist.
            </p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="cred-tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to home</span>
            </button>
          </div>
        ) : (
          <>
        {/* Projects Catalog + iOS Segmented Filter Control */}
        <section id="products" className="space-y-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-pixel-head text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[var(--bx-text)] flex items-center gap-1.5">
                  <span>All</span>
                  <MagneticLogoX
                    animateOnMount={false}
                    className="h-[1.12em] w-[1.12em] -mx-[0.10em] align-[-0.18em] select-none"
                  />
                </h2>
              </div>

              {/* Rounded Search Bar */}
              <div className="relative w-full sm:w-72">
                <DuotoneMagnifierIcon className="w-4 h-4 text-[var(--bx-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--bx-surface-subtle)] border border-transparent text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:bg-[var(--bx-surface-elevated)] focus:border-[var(--bx-border-strong)] transition-colors"
                />
              </div>
            </div>

            {/* iOS Segmented Control with physical spring-gliding thumb */}
            <SegmentedControl<CatalogFilter>
              ariaLabel="Filter projects"
              value={filter}
              onChange={setFilter}
              options={[
                { id: 'all', label: 'All', count: counts.all },
                ...(counts.software > 0
                  ? [{ id: 'software' as const, label: 'Software', count: counts.software }]
                  : []),
                ...(counts.hardware > 0
                  ? [{ id: 'hardware' as const, label: 'Hardware', count: counts.hardware }]
                  : []),
                ...(counts.openSource > 0
                  ? [{ id: 'open-source' as const, label: 'Open Source', count: counts.openSource }]
                  : []),
              ]}
            />
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="cred-card rounded-2xl p-12 text-center space-y-3">
              <p className="font-pixel-head text-xl font-bold text-[var(--bx-text)]">No matching projects found.</p>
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
                    onPointerEnter={handleSpotlightEnter}
                    onPointerMove={handleSpotlightMove}
                    onClick={() => navigate(`/x/${product.id}`)}
                    className="group cred-card cred-card-hover spotlight-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 cursor-pointer"
                  >
                    <div className="space-y-4">
                      {/* Header: Icon + Name + Platform/Version */}
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className="w-11 h-11 rounded-xl overflow-hidden bg-white dark:bg-black border border-[var(--bx-border)] flex items-center justify-center p-1.5 shrink-0 shadow-xs"
                          style={{ viewTransitionName: `product-logo-${product.id}` }}
                        >
                          <img
                            src={assetUrl(logoSrc)}
                            alt={product.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <h3
                            className="text-lg font-bold tracking-tight text-[var(--bx-text)] truncate"
                            style={{ viewTransitionName: `product-title-${product.id}` }}
                          >
                            {product.name}
                          </h3>
                          <p className="text-xs text-[var(--bx-dim)] truncate">
                            {product.cardMeta}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-[var(--bx-muted)] leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Clean Action Footer: GitHub / Releases + Details */}
                    <div className="pt-3.5 border-t border-[var(--bx-border)] flex items-center justify-between gap-3 text-xs">
                      {product.repoUrl ? (
                        <a
                          href={product.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-medium text-[var(--bx-muted)] hover:text-[var(--bx-text)] transition-colors"
                        >
                          <span>{product.actionLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span />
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
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <LatestBlogSection onNavigate={navigate} />

        <SubmitBanner onOpenEditor={openSubmitEditor} />
          </>
        )}
      </main>

      <footer className="relative border-t border-[var(--bx-border)] bg-[var(--bx-bg)] mt-12">
        <FooterWalker />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 flex flex-col md:flex-row items-center justify-between gap-5 text-xs">
          {/* Left: Brand */}
          <div className="flex items-center gap-2.5 text-[var(--bx-muted)]">
            <img
              src={assetUrl('/logos/buildx.svg')}
              alt="Build x"
              loading="lazy"
              decoding="async"
              className="w-5 h-5 object-contain shrink-0"
            />
            <span className="font-sans font-extrabold text-sm tracking-[-0.03em] text-[var(--bx-text)]">
              {BUILDX_META.name}
            </span>
            <span aria-hidden="true" className="text-[var(--bx-dim)]">·</span>
            <span>Building x that helps.</span>
          </div>

          {/* Center: Quick links */}
          <nav aria-label="Footer navigation" className="flex items-center gap-1 font-medium text-[var(--bx-muted)]">
            <a
              href={withBasePath('/#products')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/#products');
              }}
              className="px-2.5 py-1 rounded-lg hover:text-[var(--bx-text)] hover:bg-[var(--bx-surface-subtle)] transition-colors"
            >
              Products
            </a>
            <a
              href={withBasePath('/blog')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/blog');
              }}
              className="px-2.5 py-1 rounded-lg hover:text-[var(--bx-text)] hover:bg-[var(--bx-surface-subtle)] transition-colors"
            >
              Blog
            </a>
            <a
              href={withBasePath('/contact')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="px-2.5 py-1 rounded-lg hover:text-[var(--bx-text)] hover:bg-[var(--bx-surface-subtle)] transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Right: Social icons matching navbar button shape */}
          <div className="flex items-center gap-2">
            <a
              href={BUILDX_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Build x on GitHub"
              className="p-2 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-elevated)]/70 text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors active:scale-95"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={BUILDX_META.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Build x on X"
              className="p-2 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-elevated)]/70 text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors active:scale-95"
            >
              <TwitterIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={BUILDX_META.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Build x on LinkedIn"
              className="p-2 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-elevated)]/70 text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors active:scale-95"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${BUILDX_META.supportEmail}`}
              aria-label="Email Build x"
              className="p-2 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-elevated)]/70 text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors active:scale-95"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Full-width softly faded watermark wordmark with scroll-linked rise */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden select-none pointer-events-none flex justify-center pt-2 sm:pt-4 pb-1"
        >
          <span
            className="footer-watermark-reveal block whitespace-nowrap font-sans font-extrabold tracking-[-0.055em] leading-[0.88] bg-gradient-to-b from-[#d8dfe9] via-[#e6ebf2] to-transparent dark:from-white/[0.11] dark:via-white/[0.06] dark:to-transparent bg-clip-text text-transparent"
            style={{ fontSize: 'clamp(4.5rem, 21.5vw, 20rem)' }}
          >
            Build x
          </span>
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
