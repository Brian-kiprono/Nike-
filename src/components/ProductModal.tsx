import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Box, Image as ImageIcon, Sliders, X } from 'lucide-react';
import {
  PRODUCTS,
  type ProductItem,
  type SneakerSilhouette,
} from '../data/catalog';
import { MediaFrame } from './MediaFrame';
import { SneakerViewport, type CameraPreset } from '../three/SneakerViewport';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenConfigurator: (silhouette: SneakerSilhouette) => void;
}

export function ProductModal({
  product,
  onClose,
  onSelectProduct,
  onOpenConfigurator,
}: ProductModalProps) {
  const [colorIdx, setColorIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');
  const [preset, setPreset] = useState<CameraPreset>('threeQuarter');

  useEffect(() => {
    setColorIdx(0);
    setViewMode(product?.silhouette ? '3d' : 'photo');
    setPreset('threeQuarter');
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const activePalette = product.colorways[colorIdx] ?? product.colorways[0];
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.sport === product.sport || p.category === product.category)
  ).slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} Details`}
    >
      <div className="w-full max-w-6xl bg-zinc-950 border border-white/15 rounded-lg overflow-hidden my-auto shadow-2xl">
        {/* Top bar */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono-tabular text-zinc-400">
            <span>{product.family}</span>
            <span aria-hidden="true">·</span>
            <span>{product.sport}</span>
            <span aria-hidden="true">·</span>
            <span>{product.departments.join(' / ')}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product modal"
            className="p-2 text-zinc-400 hover:text-white rounded hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Stage: 3D or Photography */}
          <div className="lg:col-span-7 bg-[#070709] relative h-[360px] sm:h-[460px] lg:h-[560px]">
            {viewMode === '3d' && product.silhouette ? (
              <SneakerViewport
                silhouette={product.silhouette}
                palette={activePalette}
                environment="studio"
                cameraPreset={preset}
                autoRotate={true}
                fallbackImage={product.image}
                ariaLabel={`3D interactive inspection of ${product.name}`}
              />
            ) : (
              <MediaFrame
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                fallbackTitle={product.name}
                fallbackSubtitle={product.family}
              />
            )}

            {/* Stage Switcher & Camera Presets */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              {product.silhouette && product.image && (
                <div className="pointer-events-auto flex items-center gap-1 p-1 bg-zinc-950/95 border border-white/15 rounded-md">
                  <button
                    type="button"
                    onClick={() => setViewMode('3d')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded cursor-pointer ${
                      viewMode === '3d'
                        ? 'bg-white text-zinc-950 font-semibold'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>3D Model</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('photo')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded cursor-pointer ${
                      viewMode === 'photo'
                        ? 'bg-white text-zinc-950 font-semibold'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Photo</span>
                  </button>
                </div>
              )}

              {viewMode === '3d' && product.silhouette && (
                <div className="pointer-events-auto flex items-center gap-1 p-1 bg-zinc-950/95 border border-white/15 rounded-md ml-auto">
                  {(
                    [
                      ['threeQuarter', '3/4'],
                      ['profile', 'Side'],
                      ['heel', 'Heel'],
                      ['top', 'Top'],
                    ] as [CameraPreset, string][]
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPreset(key)}
                      className={`px-2.5 py-1 text-xs font-mono-tabular rounded cursor-pointer ${
                        preset === key
                          ? 'bg-[#E11D48] text-white'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Spec Panel */}
          <div className="lg:col-span-5 p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
                {product.name}
              </h2>
              <p className="text-sm text-zinc-400 mt-1">{product.tagline}</p>
              <p className="text-sm text-zinc-300 mt-4 leading-relaxed">
                {product.description}
              </p>

              {/* Colorway Selector */}
              <div className="mt-6">
                <p className="font-mono-tabular text-xs text-zinc-400 uppercase tracking-wider mb-2.5">
                  Colorway · {activePalette.name}
                </p>
                <div className="flex items-center gap-2.5">
                  {product.colorways.map((cw, i) => (
                    <button
                      key={cw.name}
                      type="button"
                      onClick={() => setColorIdx(i)}
                      aria-label={`Select colorway ${cw.name}`}
                      className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-transform ${
                        colorIdx === i
                          ? 'border-[#E11D48] scale-110'
                          : 'border-white/20 hover:border-white/50'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${cw.upper} 50%, ${cw.overlay} 50%)`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Construction Details */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="font-mono-tabular text-xs text-zinc-400 uppercase tracking-wider mb-3">
                  Architecture & Details
                </p>
                <ul className="space-y-2">
                  {product.details.map((d) => (
                    <li
                      key={d}
                      className="text-xs text-zinc-300 flex items-start gap-2"
                    >
                      <span className="w-1 h-1 bg-[#E11D48] rounded-full mt-1.5 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap gap-3">
                {product.silhouette && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenConfigurator(product.silhouette!);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-white text-zinc-950 text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Open in 3D Configurator</span>
                  </button>
                )}
                <a
                  href={product.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-zinc-900 border border-white/15 text-white text-xs font-semibold uppercase tracking-wider rounded-md hover:border-white/40 transition-colors"
                >
                  <span>Official Nike.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Related Products */}
              {related.length > 0 && (
                <div className="pt-4 border-t border-white/10">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
                    Related Silhouettes
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {related.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectProduct(rel)}
                        className="px-3 py-1.5 bg-zinc-900 border border-white/10 rounded text-xs text-zinc-300 hover:text-white hover:border-white/30 cursor-pointer"
                      >
                        {rel.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
