import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  ATHLETES,
  ICONIC_STORIES,
  PRODUCTS,
  TECH_MODULES,
  type ProductItem,
  type SneakerSilhouette,
} from '../data/catalog';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onInspectProduct: (product: ProductItem) => void;
  onInspectSilhouette: (silhouette: SneakerSilhouette) => void;
  onJumpSection: (sectionId: string) => void;
}

export function SearchModal({
  open,
  onClose,
  onInspectProduct,
  onInspectSilhouette,
  onJumpSection,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const products = q
      ? PRODUCTS.filter((p) =>
          `${p.name} ${p.family} ${p.sport} ${p.category} ${p.tagline}`
            .toLowerCase()
            .includes(q)
        )
      : PRODUCTS.slice(0, 5);

    const stories = q
      ? ICONIC_STORIES.filter((s) =>
          `${s.title} ${s.year} ${s.designer} ${s.innovation}`
            .toLowerCase()
            .includes(q)
        )
      : ICONIC_STORIES.slice(0, 3);

    const techs = q
      ? TECH_MODULES.filter((t) =>
          `${t.name} ${t.summary} ${t.layer}`.toLowerCase().includes(q)
        )
      : [];

    const athletes = q
      ? ATHLETES.filter((a) =>
          `${a.name} ${a.sport} ${a.footwear}`.toLowerCase().includes(q)
        )
      : [];

    return { products, stories, techs, athletes };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-start justify-center p-4 pt-20 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
    >
      <div className="w-full max-w-3xl bg-zinc-950 border border-white/15 rounded-lg overflow-hidden shadow-2xl">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-4 h-4 text-[#E11D48] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Air Jordan 1, Alphafly, ZoomX, Michael Jordan, Running..."
            aria-label="Search entire Nike Move Beyond catalog"
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-zinc-400 hover:text-white rounded hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto space-y-6">
          {/* Products */}
          {results.products.length > 0 && (
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
                Products & Silhouettes
              </p>
              <div className="divide-y divide-white/10 border border-white/10 rounded-md">
                {results.products.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspectProduct(p);
                    }}
                    className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{p.name}</p>
                      <p className="text-xs text-zinc-400">
                        {p.family} · {p.sport} · {p.category}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-500" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stories */}
          {results.stories.length > 0 && (
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
                Iconic Stories
              </p>
              <div className="flex flex-wrap gap-2">
                {results.stories.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspectSilhouette(s.silhouette);
                    }}
                    className="px-3.5 py-2 bg-zinc-900 border border-white/10 rounded text-xs text-zinc-200 hover:border-white/35 cursor-pointer"
                  >
                    {s.year} · {s.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tech */}
          {results.techs.length > 0 && (
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {results.techs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpSection('innovation');
                    }}
                    className="px-3.5 py-2 bg-zinc-900 border border-white/10 rounded text-xs text-zinc-200 hover:border-white/35 cursor-pointer"
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Athletes */}
          {results.athletes.length > 0 && (
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
                Athletes
              </p>
              <div className="flex flex-wrap gap-2">
                {results.athletes.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpSection('athletes');
                    }}
                    className="px-3.5 py-2 bg-zinc-900 border border-white/10 rounded text-xs text-zinc-200 hover:border-white/35 cursor-pointer"
                  >
                    {a.name} · {a.sport}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.products.length === 0 &&
            results.stories.length === 0 &&
            results.techs.length === 0 &&
            results.athletes.length === 0 && (
              <p className="text-sm text-zinc-400 text-center py-8">
                No matching items found for “{query}”.
              </p>
            )}
        </div>
      </div>
    </div>
  );
}
