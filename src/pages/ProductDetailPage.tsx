import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Link2, Mail } from 'lucide-react';
import {
  BUILDX_META,
  BUILDX_PRODUCTS,
  type BuildXProduct,
} from '../data/productsData';
import { useTheme } from '../context/theme';
import { assetUrl, withBasePath } from '../utils/assetUrl';

interface ProductDetailPageProps {
  product: BuildXProduct;
  onNavigate: (target: string) => void;
}

type DetailViewMode = 'simple' | 'technical';

function detectDefaultOsIndex(commands?: BuildXProduct['installCommands']): number {
  if (!commands || commands.length === 0 || typeof navigator === 'undefined') return 0;
  const ua = navigator.userAgent.toLowerCase();
  const target = ua.includes('win') ? 'Windows' : ua.includes('mac') ? 'macOS' : 'Linux';
  const idx = commands.findIndex((c) => c.os === target);
  return idx >= 0 ? idx : 0;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, onNavigate }) => {
  const { theme } = useTheme();
  const [viewMode, setViewMode] = useState<DetailViewMode>('simple');
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedUsage, setCopiedUsage] = useState<string | null>(null);
  const [activeOsIdx, setActiveOsIdx] = useState(() =>
    detectDefaultOsIndex(product.installCommands)
  );

  const isSimple = viewMode === 'simple';
  const installOptions = product.installCommands;
  const activeInstall =
    installOptions && installOptions.length > 0
      ? installOptions[Math.min(activeOsIdx, installOptions.length - 1)]
      : null;
  const displayedCommand = activeInstall?.command ?? product.quickCommand;

  const logoSrc = theme === 'dark' && product.logoDark ? product.logoDark : product.logo;

  const otherProducts = BUILDX_PRODUCTS.filter((p) => p.id !== product.id);
  const nextProduct = otherProducts[0] ?? null;

  const activeSpecs = isSimple ? product.simple.specs : product.specs;
  const activeDescription = isSimple ? product.simple.description : product.description;
  const activeTagline = isSimple ? product.simple.tagline : product.tagline;
  const activeBullets = isSimple ? product.simple.benefits : product.highlights;
  const activeBulletHeading = isSimple ? 'What it does for you' : 'Design & Behavior';
  const activePanelTitle = isSimple ? product.simple.stepsTitle : product.preview.title;
  const activePanelSubtitle = isSimple ? product.simple.stepsSubtitle : product.preview.subtitle;
  const activeSteps = isSimple ? product.simple.steps : product.preview.steps;

  const handleCopyCommand = () => {
    if (!displayedCommand) return;
    navigator.clipboard.writeText(displayedCommand);
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  const handleCopyShareUrl = () => {
    const url =
      typeof window !== 'undefined' ? window.location.href : withBasePath(`/x/${product.id}`);
    navigator.clipboard.writeText(url);
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 1800);
  };

  const handleCopyUsage = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedUsage(cmd);
    window.setTimeout(() => setCopiedUsage(null), 1500);
  };

  const requestMailto = `mailto:${BUILDX_META.email}?subject=${encodeURIComponent(
    `Build x Access Request: ${product.name}`
  )}`;

  return (
    <div className="space-y-8 sm:space-y-10 pb-6">
      {/* Top Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-mono">
          <a
            href={withBasePath('/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/#products');
            }}
            className="inline-flex items-center gap-1.5 text-[var(--bx-muted)] hover:text-[var(--bx-text)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All x</span>
          </a>
          <span aria-hidden="true" className="text-[var(--bx-dim)]">
            /
          </span>
          <span className="text-[var(--bx-text)] font-medium">{product.id}</span>
        </div>

        <button
          type="button"
          onClick={handleCopyShareUrl}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-none border border-[var(--bx-border)] bg-[var(--bx-surface)] text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors cursor-pointer"
        >
          {copiedUrl ? (
            <Check className="w-3 h-3 text-[var(--bx-accent)]" />
          ) : (
            <Link2 className="w-3 h-3" />
          )}
          <span>{copiedUrl ? 'Link copied' : 'Copy link'}</span>
        </button>
      </nav>

      {/* Editorial Product Header */}
      <header className="pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-none overflow-hidden bg-white dark:bg-black border border-[var(--bx-border)] flex items-center justify-center p-2 shrink-0">
            <img
              src={assetUrl(logoSrc)}
              alt={product.name}
              decoding="async"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--bx-dim)]">
              <span>{product.badge}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--bx-accent)] font-medium">{product.status}</span>
              {product.author && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>@{product.author}</span>
                </>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--bx-text)]">
              {product.name}
            </h1>
            <p className="text-sm sm:text-base text-[var(--bx-muted)]">
              {activeTagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {product.repoUrl ? (
            <a
              href={product.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cred-tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-none text-xs sm:text-sm font-bold"
            >
              <span>{product.actionLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <a
              href={requestMailto}
              className="cred-tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-none text-xs sm:text-sm font-bold"
            >
              <Mail className="w-4 h-4" />
              <span>{product.actionLabel}</span>
            </a>
          )}
        </div>
      </header>

      {/* Simple vs Technical Switch Tab Bar */}
      <div className="border-b border-[var(--bx-border)] flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Explanation level" className="flex items-center gap-6">
          <button
            type="button"
            role="tab"
            aria-selected={isSimple}
            onClick={() => setViewMode('simple')}
            className={`pb-3 -mb-px text-xs sm:text-sm transition-colors cursor-pointer ${
              isSimple
                ? 'border-b-2 border-[var(--bx-accent)] text-[var(--bx-text)] font-semibold'
                : 'text-[var(--bx-dim)] hover:text-[var(--bx-text)]'
            }`}
          >
            Simple
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isSimple}
            onClick={() => setViewMode('technical')}
            className={`pb-3 -mb-px text-xs sm:text-sm transition-colors cursor-pointer ${
              !isSimple
                ? 'border-b-2 border-[var(--bx-accent)] text-[var(--bx-text)] font-semibold'
                : 'text-[var(--bx-dim)] hover:text-[var(--bx-text)]'
            }`}
          >
            Technical
          </button>
        </div>

        <span className="pb-3 font-mono text-[11px] text-[var(--bx-dim)] hidden sm:inline">
          {isSimple ? 'Plain-English overview' : 'Architecture specs & commands'}
        </span>
      </div>

      {/* Hairline Key-Value Spec Strip */}
      <section
        aria-label={isSimple ? 'Quick facts' : 'Technical specifications'}
        className="border border-[var(--bx-border)] bg-[var(--bx-surface)] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 sm:divide-x divide-[var(--bx-border)]"
      >
        {activeSpecs.map((spec) => (
          <div key={spec.label} className="p-4 space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--bx-dim)]">
              {spec.label}
            </div>
            <div className="text-xs sm:text-sm font-medium text-[var(--bx-text)]">
              {spec.value}
            </div>
          </div>
        ))}
      </section>

      {/* Main 2-Column Editorial Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Summary, Key Points, Install / Download */}
        <div className="lg:col-span-7 space-y-8">
          <p className="text-sm sm:text-base text-[var(--bx-text)] leading-relaxed">
            {activeDescription}
          </p>

          <div className="space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--bx-dim)]">
              {activeBulletHeading}
            </h2>
            <ol className="border-t border-[var(--bx-border)] divide-y divide-[var(--bx-border)]">
              {activeBullets.map((item, idx) => (
                <li key={item} className="py-3 flex items-baseline gap-4 text-xs sm:text-sm">
                  <span className="font-mono text-[11px] text-[var(--bx-dim)] shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-[var(--bx-muted)] leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Install block (shown in Technical always, and in Simple for CLI tools so beginners can copy in 1 click) */}
          {displayedCommand && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--bx-dim)]">
                  {isSimple ? 'Quick Setup (Paste in Terminal)' : 'Install'}
                </h2>
                {installOptions && installOptions.length > 0 && (
                  <div
                    role="tablist"
                    aria-label="Operating system"
                    className="flex items-center gap-4 border-b border-[var(--bx-border)]"
                  >
                    {installOptions.map((item, idx) => {
                      const isActive = idx === Math.min(activeOsIdx, installOptions.length - 1);
                      return (
                        <button
                          key={item.os}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => {
                            setActiveOsIdx(idx);
                            setCopiedCmd(false);
                          }}
                          className={`pb-1.5 -mb-px font-mono text-xs transition-colors cursor-pointer ${
                            isActive
                              ? 'border-b-2 border-[var(--bx-accent)] text-[var(--bx-text)] font-semibold'
                              : 'text-[var(--bx-dim)] hover:text-[var(--bx-text)]'
                          }`}
                        >
                          {item.os}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="rounded-none bg-[var(--bx-spotlight-bg)] text-[var(--bx-spotlight-text)] border border-[var(--bx-spotlight-border)] p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <code className="font-mono text-xs leading-relaxed text-[var(--bx-spotlight-text)] whitespace-pre-wrap break-words select-all">
                    <span className="text-[var(--bx-accent)] select-none mr-2">$</span>
                    {displayedCommand}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    aria-label="Copy install command"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-1 border border-[var(--bx-spotlight-border)] text-[var(--bx-spotlight-muted)] hover:text-[var(--bx-spotlight-text)] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedCmd ? (
                      <Check className="w-3.5 h-3.5 text-[#70e627] dark:text-[#1ea012]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {!isSimple && activeInstall?.note && (
                  <p className="font-mono text-[11px] text-[var(--bx-spotlight-muted)] leading-relaxed border-t border-[var(--bx-spotlight-border)] pt-2.5">
                    {activeInstall.note}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Friendly download prompt for non-CLI apps in Simple view */}
          {isSimple && !displayedCommand && product.simple.ctaHint && product.repoUrl && (
            <div className="border border-[var(--bx-border)] bg-[var(--bx-surface)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[var(--bx-muted)] leading-relaxed">
                {product.simple.ctaHint}
              </p>
              <a
                href={product.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bx-text)] hover:text-[var(--bx-accent)] transition-colors shrink-0"
              >
                <span>Open {product.actionLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Common Commands (Technical view only) */}
          {!isSimple && product.usageExamples && product.usageExamples.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--bx-dim)]">
                Common Commands
              </h2>
              <div className="border border-[var(--bx-border)] bg-[var(--bx-surface)] divide-y divide-[var(--bx-border)]">
                {product.usageExamples.map((ex) => (
                  <div
                    key={ex.cmd}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                      <code className="font-mono font-semibold text-[var(--bx-text)] shrink-0">
                        {ex.cmd}
                      </code>
                      <span className="text-[var(--bx-muted)]">{ex.desc}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyUsage(ex.cmd)}
                      aria-label={`Copy ${ex.cmd}`}
                      className="font-mono text-[10px] text-[var(--bx-dim)] hover:text-[var(--bx-text)] cursor-pointer shrink-0"
                    >
                      {copiedUsage === ex.cmd ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: How it works (Simple) vs Technical Pipeline / Stack */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="border border-[var(--bx-border)] bg-[var(--bx-surface)] p-5 space-y-4">
            <div className="space-y-1">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--bx-dim)]">
                {activePanelTitle}
              </h2>
              <p className="text-xs text-[var(--bx-muted)]">{activePanelSubtitle}</p>
            </div>

            <div className="border-t border-[var(--bx-border)] divide-y divide-[var(--bx-border)]">
              {activeSteps.map((s) => (
                <div key={s.step} className="py-3.5 space-y-1">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="text-[var(--bx-accent)] font-semibold">{s.step}</span>
                    <span className="font-semibold text-[var(--bx-text)]">{s.title}</span>
                  </div>
                  <p className="text-xs text-[var(--bx-muted)] leading-relaxed pl-6">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {!isSimple && (
            <div className="border border-[var(--bx-border)] bg-[var(--bx-surface)] p-4 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--bx-dim)] shrink-0">
                Stack
              </span>
              <span className="font-mono text-xs text-[var(--bx-muted)] text-right">
                {product.tags.join(' · ')}
              </span>
            </div>
          )}
        </aside>
      </div>

      {/* Bottom Sibling Switcher */}
      {nextProduct && (
        <div className="pt-6 border-t border-[var(--bx-border)] flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-[var(--bx-dim)]">Next in catalog</span>
          <a
            href={withBasePath(`/x/${nextProduct.id}`)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/x/${nextProduct.id}`);
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bx-text)] hover:text-[var(--bx-accent)] transition-colors"
          >
            <span>{nextProduct.name}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </div>
  );
};
