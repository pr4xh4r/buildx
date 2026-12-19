import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Download, Link2, Mail } from 'lucide-react';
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
    <div className="max-w-3xl mx-auto w-full space-y-10 pb-8">
      {/* Top Bar */}
      <nav aria-label="Breadcrumb" className="flex items-center justify-between gap-4">
        <a
          href={withBasePath('/#products')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/#products');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bx-muted)] hover:text-[var(--bx-text)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to projects</span>
        </a>

        <button
          type="button"
          onClick={handleCopyShareUrl}
          className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-xl border border-[var(--bx-border)] bg-[var(--bx-surface-elevated)] text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors cursor-pointer active:scale-95"
        >
          {copiedUrl ? (
            <Check className="w-3.5 h-3.5 text-[var(--bx-accent)]" />
          ) : (
            <Link2 className="w-3.5 h-3.5" />
          )}
          <span>{copiedUrl ? 'Copied' : 'Copy link'}</span>
        </button>
      </nav>

      {/* Clean Header */}
      <header className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white dark:bg-black border border-[var(--bx-border)] flex items-center justify-center p-2 shrink-0 shadow-xs">
              <img
                src={assetUrl(logoSrc)}
                alt={product.name}
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="min-w-0 space-y-0.5">
              <h1 className="font-pixel-head text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[var(--bx-text)]">
                {product.name}
              </h1>
              <p className="text-sm text-[var(--bx-muted)]">
                {activeTagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {product.repoUrl ? (
              <a
                href={product.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cred-tactile-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold"
              >
                <span>{product.actionLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <a
                href={requestMailto}
                className="cred-tactile-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold"
              >
                <Mail className="w-4 h-4" />
                <span>{product.actionLabel}</span>
              </a>
            )}
          </div>
        </div>

        {/* Simple / Technical Switch */}
        <div role="tablist" aria-label="View mode" className="ios-segmented inline-flex items-center gap-0.5">
          <button
            type="button"
            role="tab"
            aria-selected={isSimple}
            onClick={() => setViewMode('simple')}
            className={`ios-segmented-item px-4 py-1.5 text-xs font-semibold cursor-pointer ${
              isSimple
                ? 'ios-segmented-active'
                : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)]'
            }`}
          >
            Simple
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isSimple}
            onClick={() => setViewMode('technical')}
            className={`ios-segmented-item px-4 py-1.5 text-xs font-semibold cursor-pointer ${
              !isSimple
                ? 'ios-segmented-active'
                : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)]'
            }`}
          >
            Technical
          </button>
        </div>
      </header>

      {/* Plain Intro */}
      <p className="text-base text-[var(--bx-text)]/90 leading-relaxed">
        {activeDescription}
      </p>

      {/* Install Command (right up front) */}
      {displayedCommand && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[var(--bx-text)]">
              Install
            </h2>
            {installOptions && installOptions.length > 0 && (
              <div
                role="tablist"
                aria-label="Operating system"
                className="ios-segmented inline-flex items-center gap-0.5"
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
                      className={`ios-segmented-item px-3 py-1 text-xs font-semibold cursor-pointer ${
                        isActive
                          ? 'ios-segmented-active'
                          : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)]'
                      }`}
                    >
                      {item.os}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[var(--bx-spotlight-bg)] text-[var(--bx-spotlight-text)] border border-[var(--bx-spotlight-border)] p-4 space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <code className="font-mono text-xs sm:text-[13px] leading-relaxed text-[var(--bx-spotlight-text)] whitespace-pre-wrap break-words select-all">
                {displayedCommand}
              </code>
              <button
                type="button"
                onClick={handleCopyCommand}
                aria-label="Copy install command"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border border-[var(--bx-spotlight-border)] text-[var(--bx-spotlight-muted)] hover:text-[var(--bx-spotlight-text)] transition-colors cursor-pointer shrink-0 active:scale-95"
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
              <p className="text-xs text-[var(--bx-spotlight-muted)] leading-relaxed border-t border-[var(--bx-spotlight-border)] pt-2.5">
                {activeInstall.note}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Downloads (right up front for apps) */}
      {product.downloads && product.downloads.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-base font-bold text-[var(--bx-text)]">
              Downloads
            </h2>
            <span className="text-xs text-[var(--bx-dim)]">
              Includes SHA-256 checksums
            </span>
          </div>

          <div className="cred-card rounded-2xl overflow-hidden divide-y divide-[var(--bx-border)]">
            {product.downloads.map((dl) => (
              <div
                key={dl.platform}
                className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-[var(--bx-text)]">
                    {dl.platform}
                  </span>
                  <span className="text-xs text-[var(--bx-dim)]">
                    {dl.version}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <a
                    href={dl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--bx-accent)] hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{dl.packageLabel}</span>
                  </a>

                  {dl.secondaryUrl && dl.secondaryLabel && (
                    <a
                      href={dl.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--bx-muted)] hover:text-[var(--bx-text)] transition-colors"
                    >
                      {dl.secondaryLabel}
                    </a>
                  )}

                  {!isSimple && dl.sha256Url && (
                    <a
                      href={dl.sha256Url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--bx-dim)] hover:text-[var(--bx-text)] transition-colors"
                    >
                      .sha256
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Simple Bullet List */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[var(--bx-text)]">
          {isSimple ? 'What it does' : 'Technical details'}
        </h2>
        <ul className="space-y-2.5">
          {activeBullets.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-[var(--bx-muted)] leading-relaxed">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[var(--bx-accent)] mt-2 shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Simple Inline Steps */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[var(--bx-text)]">
          {isSimple ? 'How to start' : 'How it works'}
        </h2>
        <ol className="space-y-3.5">
          {activeSteps.map((s, idx) => (
            <li key={s.step} className="flex items-start gap-3.5">
              <span className="w-6 h-6 rounded-lg bg-[var(--bx-accent-soft)] text-[var(--bx-accent)] text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <div className="space-y-0.5">
                <div className="text-sm font-semibold text-[var(--bx-text)]">
                  {s.title}
                </div>
                <p className="text-sm text-[var(--bx-muted)] leading-relaxed">
                  {s.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Commands (Technical view only) */}
      {!isSimple && product.usageExamples && product.usageExamples.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-bold text-[var(--bx-text)]">
            Commands
          </h2>
          <div className="cred-card rounded-2xl overflow-hidden divide-y divide-[var(--bx-border)]">
            {product.usageExamples.map((ex) => (
              <div
                key={ex.cmd}
                className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 min-w-0">
                  <code className="font-mono text-xs font-semibold text-[var(--bx-text)] shrink-0">
                    {ex.cmd}
                  </code>
                  <span className="text-xs text-[var(--bx-muted)]">{ex.desc}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyUsage(ex.cmd)}
                  aria-label={`Copy ${ex.cmd}`}
                  className="text-xs font-medium text-[var(--bx-dim)] hover:text-[var(--bx-text)] cursor-pointer shrink-0"
                >
                  {copiedUsage === ex.cmd ? 'Copied' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quiet Info Summary */}
      <section className="pt-6 border-t border-[var(--bx-border)] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        {activeSpecs.map((spec) => (
          <div key={spec.label} className="space-y-0.5">
            <div className="text-[var(--bx-dim)]">{spec.label}</div>
            <div className="font-medium text-[var(--bx-text)]">{spec.value}</div>
          </div>
        ))}
      </section>

      {/* Next Project Link */}
      {nextProduct && (
        <div className="pt-6 border-t border-[var(--bx-border)] flex items-center justify-between gap-4">
          <span className="text-xs text-[var(--bx-dim)]">Next project</span>
          <a
            href={withBasePath(`/x/${nextProduct.id}`)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/x/${nextProduct.id}`);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bx-text)] hover:text-[var(--bx-accent)] transition-colors"
          >
            <span>{nextProduct.name}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </div>
  );
};
