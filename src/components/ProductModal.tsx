import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Sparkles, Terminal, X } from 'lucide-react';
import { BUILDX_META, type BuildXProduct } from '../data/productsData';
import { assetUrl } from '../utils/assetUrl';

interface ProductModalProps {
  product: BuildXProduct | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const handleCopyCommand = () => {
    if (!product.quickCommand) return;
    navigator.clipboard.writeText(product.quickCommand);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const requestMailto = `mailto:${BUILDX_META.email}?subject=${encodeURIComponent(
    `Build x Access Request: ${product.name}`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} details`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="cred-card animate-sheet-in w-full sm:max-w-xl rounded-none p-6 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="sm:hidden w-10 h-1 rounded-full bg-[var(--bx-border-strong)] mx-auto -mt-2 mb-2" />

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-none overflow-hidden bg-white dark:bg-black border border-[var(--bx-border)] flex items-center justify-center p-2 shrink-0">
              <img src={assetUrl(product.logo)} alt={product.name} className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bx-dim)]">
                  {product.badge}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-none bg-[var(--bx-accent-soft)] text-[var(--bx-accent)]">
                  {product.status}
                </span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-[var(--bx-text)] mt-0.5">
                {product.name}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--bx-muted)] mt-0.5">
                {product.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product modal"
            className="p-2 rounded-none bg-[var(--bx-surface-subtle)] border border-[var(--bx-border)] text-[var(--bx-muted)] hover:text-[var(--bx-text)] hover:border-[var(--bx-border-strong)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[var(--bx-muted)] leading-relaxed">
          {product.description}
        </p>

        {/* Highlights */}
        <div className="rounded-none bg-[var(--bx-surface-subtle)] border border-[var(--bx-border)] p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--bx-accent)] uppercase tracking-[0.14em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Highlights</span>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--bx-text)]">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--bx-accent)] mt-2 shrink-0" />
                <span className="text-[var(--bx-muted)]">{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Setup / Clone Command */}
        {product.quickCommand && (
          <div className="rounded-none bg-black text-white p-3.5 border border-white/15 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.12em] text-[10px]">
                <Terminal className="w-3.5 h-3.5 text-[#70e627]" />
                Quick Start
              </span>
              <button
                type="button"
                onClick={handleCopyCommand}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#70e627] hover:text-white cursor-pointer"
              >
                {copiedCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <code className="block font-mono text-xs text-zinc-100 overflow-x-auto whitespace-nowrap pb-0.5">
              {product.quickCommand}
            </code>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] font-medium px-2.5 py-1 rounded-none bg-[var(--bx-surface-subtle)] border border-[var(--bx-border)] text-[var(--bx-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Primary Action */}
        <div className="pt-1 flex items-center gap-3">
          {product.repoUrl ? (
            <a
              href={product.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cred-tactile-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-none text-sm font-bold"
            >
              <span>{product.actionLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <a
              href={requestMailto}
              className="cred-tactile-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-none text-sm font-bold"
            >
              <Mail className="w-4 h-4" />
              <span>{product.actionLabel}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
