import React, { useCallback, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Copy,
  PenLine,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { BUILDX_META } from '../data/productsData';
import { BUILDX_POSTS, type BlogCategory, type BuildXPost } from '../data/blogData';
import { DuotoneMagnifierIcon } from '../components/CircuitPattern';
import { HeroPixelGrid } from '../components/HeroPixelGrid';
import { SegmentedControl } from '../components/SegmentedControl';
import { SubmissionModal } from '../components/SubmissionModal';
import { assetUrl } from '../utils/assetUrl';
import { handleSpotlightEnter, handleSpotlightMove } from '../utils/spotlight';

interface BlogPageProps {
  postId: string | null;
  onNavigate: (path: string) => void;
}

const CATEGORIES: BlogCategory[] = ['All', 'Blog', 'Engineering', 'Community', 'Hardware'];

const ArticleReader: React.FC<{
  post: BuildXPost;
  onNavigate: (path: string) => void;
}> = ({ post, onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const currentIdx = BUILDX_POSTS.findIndex((p) => p.id === post.id);
  const prevPost = currentIdx > 0 ? BUILDX_POSTS[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < BUILDX_POSTS.length - 1
      ? BUILDX_POSTS[currentIdx + 1]
      : null;

  const handleCopySnippet = () => {
    if (!post.codeSnippet) return;
    navigator.clipboard.writeText(post.codeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="max-w-3xl mx-auto w-full space-y-8">
      <button
        type="button"
        onClick={() => onNavigate('/blog')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--bx-muted)] hover:text-[var(--bx-accent)] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>All articles</span>
      </button>

      <header className="space-y-5 pb-6 border-b border-[var(--bx-border)]">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-mono text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-lg bg-[var(--bx-accent-soft)] text-[var(--bx-accent)]">
            {post.category}
          </span>
          {post.reviewedByBuildX && (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-lg border border-[var(--bx-border)] bg-[var(--bx-surface-subtle)] text-[var(--bx-text)]">
              <ShieldCheck className="w-3 h-3 text-[var(--bx-accent)]" />
              Reviewed by Build x
            </span>
          )}
          <span className="font-mono text-xs text-[var(--bx-dim)]">{post.publishedAt}</span>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--bx-dim)]">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>

        <div className="flex items-start gap-4">
          {post.logo && (
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden bg-white border border-[var(--bx-border)] flex items-center justify-center p-2 shrink-0 shadow-xs mt-1"
              style={{ viewTransitionName: `blog-logo-${post.id}` }}
            >
              <img
                src={assetUrl(post.logo)}
                alt={post.title}
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>
          )}
          <h1
            className="font-pixel-head text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.035em] text-[var(--bx-text)] leading-[1.08]"
            style={{ viewTransitionName: `blog-title-${post.id}` }}
          >
            {post.title}
          </h1>
        </div>

        <p className="text-sm sm:text-base text-[var(--bx-muted)] leading-relaxed">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-3">
            {!post.author && (
              <div className="w-9 h-9 rounded-xl bg-[var(--bx-surface-elevated)] border border-[var(--bx-border)] flex items-center justify-center p-1.5 shrink-0">
                <img
                  src={assetUrl('/logos/buildx.svg')}
                  alt={BUILDX_META.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div className="text-xs">
              <div className="font-bold text-[var(--bx-text)]">
                {post.author ? `@${post.author}` : BUILDX_META.name}
              </div>
              {post.author && (
                <div className="text-[var(--bx-dim)]">Community Contributor</div>
              )}
            </div>
          </div>

          {post.projectUrl && (
            <a
              href={post.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cred-outline-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[var(--bx-surface-elevated)] text-xs font-semibold text-[var(--bx-text)]"
            >
              <span>Read source</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </header>

      <div className="space-y-5 text-sm sm:text-base text-[var(--bx-text)]/90 leading-relaxed">
        {post.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {post.projectUrl && (
        <div className="cred-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5 min-w-0">
            <div className="text-xs font-semibold text-[var(--bx-text)]">
              Read the full piece
            </div>
            <a
              href={post.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm text-[var(--bx-accent)] hover:underline break-all"
            >
              {post.projectUrl}
            </a>
          </div>

          <a
            href={post.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cred-tactile-btn inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold shrink-0"
          >
            <span>Open link</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {post.codeSnippet && (
        <div className="rounded-2xl bg-black text-white p-4 border border-white/15 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.12em] text-[10px]">
              <Terminal className="w-3.5 h-3.5 text-[#70e627]" />
              {post.codeSnippet.label}
            </span>
            <button
              type="button"
              onClick={handleCopySnippet}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#70e627] hover:text-white cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <code className="block font-mono text-xs sm:text-sm text-zinc-100 overflow-x-auto whitespace-nowrap pb-0.5">
            {post.codeSnippet.code}
          </code>
        </div>
      )}

      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] font-medium px-2.5 py-1 rounded-lg bg-[var(--bx-surface-subtle)] border border-[var(--bx-border)] text-[var(--bx-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {(prevPost || nextPost) && (
        <nav
          aria-label="More articles"
          className="pt-8 border-t border-[var(--bx-border)] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevPost ? (
            <button
              type="button"
              onClick={() => onNavigate(`/blog/${prevPost.id}`)}
              className="cred-card cred-card-hover rounded-2xl p-4 text-left space-y-1.5 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--bx-dim)]">
                <ArrowLeft className="w-3 h-3" />
                Previous
              </span>
              <div className="text-sm font-bold text-[var(--bx-text)] line-clamp-1">
                {prevPost.title}
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextPost && (
            <button
              type="button"
              onClick={() => onNavigate(`/blog/${nextPost.id}`)}
              className="cred-card cred-card-hover rounded-2xl p-4 text-left sm:text-right space-y-1.5 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1 sm:justify-end font-mono text-[10px] uppercase tracking-wider text-[var(--bx-dim)]">
                Next
                <ArrowRight className="w-3 h-3" />
              </span>
              <div className="text-sm font-bold text-[var(--bx-text)] line-clamp-1">
                {nextPost.title}
              </div>
            </button>
          )}
        </nav>
      )}
    </article>
  );
};

export const BlogPage: React.FC<BlogPageProps> = ({ postId, onNavigate }) => {
  const [category, setCategory] = useState<BlogCategory>('All');
  const [query, setQuery] = useState('');
  const [submitOpen, setSubmitOpen] = useState(false);

  const closeSubmit = useCallback(() => setSubmitOpen(false), []);

  const activePost = useMemo(
    () => (postId ? BUILDX_POSTS.find((p) => p.id === postId) ?? null : null),
    [postId]
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BUILDX_POSTS.filter((post) => {
      const catOk = category === 'All' || post.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  if (postId && activePost) {
    return <ArticleReader post={activePost} onNavigate={onNavigate} />;
  }

  if (postId && !activePost) {
    return (
      <div className="max-w-xl mx-auto cred-card rounded-2xl p-10 text-center space-y-4">
        <h1 className="font-pixel-head text-2xl font-bold text-[var(--bx-text)]">
          Article not found.
        </h1>
        <p className="text-sm text-[var(--bx-muted)]">
          The post you are looking for does not exist.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/blog')}
          className="cred-tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to blog</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--bx-muted)] hover:text-[var(--bx-accent)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to home</span>
        </button>

        <div className="cred-card rounded-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
          <HeroPixelGrid />

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[var(--bx-accent)]">
                Blog
              </div>
              <h1 className="font-pixel-head text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.04em] leading-[1.06] text-[var(--bx-text)]">
                Build blog.
              </h1>
              <p className="text-sm sm:text-base text-[var(--bx-muted)] leading-relaxed">
                Understand the future. Decode the universe.
              </p>
            </div>

            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setSubmitOpen(true)}
                className="cred-tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
              >
                <PenLine className="w-3.5 h-3.5" />
                <span>Submit a Post</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4">
          <SegmentedControl<BlogCategory>
            ariaLabel="Filter articles"
            value={category}
            onChange={setCategory}
            options={CATEGORIES.map((cat) => ({
              id: cat,
              label: cat,
              count:
                cat === 'All'
                  ? BUILDX_POSTS.length
                  : BUILDX_POSTS.filter((p) => p.category === cat).length,
            })).filter((opt) => opt.id === 'All' || opt.count > 0)}
          />

          <div className="relative w-full sm:w-72">
            <DuotoneMagnifierIcon className="w-4 h-4 text-[var(--bx-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, tags..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--bx-surface-subtle)] border border-transparent text-sm text-[var(--bx-text)] placeholder:text-[var(--bx-dim)] focus:outline-none focus:bg-[var(--bx-surface-elevated)] focus:border-[var(--bx-border-strong)] transition-colors"
            />
          </div>
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="cred-card rounded-2xl p-12 text-center space-y-3">
          <p className="font-pixel-head text-xl font-bold text-[var(--bx-text)]">
            No matching articles found.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="text-xs font-semibold text-[var(--bx-accent)] hover:underline cursor-pointer"
          >
            Reset filters →
          </button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 gap-4 ${
            filteredPosts.length >= 2 ? 'md:grid-cols-2' : ''
          }`}
        >
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onPointerEnter={handleSpotlightEnter}
              onPointerMove={handleSpotlightMove}
              onClick={() => onNavigate(`/blog/${post.id}`)}
              className="group cred-card cred-card-hover spotlight-card rounded-2xl p-5 flex flex-col justify-between gap-5 cursor-pointer"
            >
              <div className="space-y-3.5">
                <div className="flex items-start gap-3.5 min-w-0">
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
                  <div className="min-w-0 space-y-1">
                    <h2
                      className="text-lg font-bold tracking-tight text-[var(--bx-text)] group-hover:text-[var(--bx-accent)] transition-colors leading-snug"
                      style={{ viewTransitionName: `blog-title-${post.id}` }}
                    >
                      {post.title}
                    </h2>
                    <div className="flex items-center gap-2 text-xs text-[var(--bx-dim)]">
                      <span>{post.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[var(--bx-muted)] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="space-y-3">
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2.5 py-0.5 rounded-lg bg-[var(--bx-surface-subtle)] border border-[var(--bx-border)] text-[var(--bx-dim)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-[var(--bx-border)] flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-[var(--bx-dim)]">
                    {post.publishedAt}
                    {post.author ? ` · @${post.author}` : ''}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--bx-accent)] group-hover:translate-x-0.5 transition-transform">
                    <span>Read article</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <SubmissionModal open={submitOpen} initialKind="blog" onClose={closeSubmit} />
    </div>
  );
};
