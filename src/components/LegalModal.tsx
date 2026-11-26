import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  open: boolean;
  onClose: () => void;
}

export function LegalModal({ open, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Privacy and Legal Concept Notice"
    >
      <div className="w-full max-w-2xl bg-zinc-950 border border-white/15 rounded-lg overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-white">
            Privacy, Trademarks & Concept Notice
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="p-1.5 text-zinc-400 hover:text-white rounded hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm text-zinc-300 leading-relaxed">
          <div>
            <h3 className="font-mono-tabular text-xs uppercase tracking-widest text-[#E11D48] mb-1.5">
              Independent Unofficial Concept
            </h3>
            <p>
              NIKE — MOVE BEYOND is an independent, unofficial digital brand
              redesign concept built for interactive WebGL 3D product
              visualization and design demonstration. It is not affiliated with,
              endorsed by, sponsored by, or officially connected to Nike, Inc.
            </p>
          </div>

          <div>
            <h3 className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400 mb-1.5">
              Trademarks & Product Names
            </h3>
            <p>
              “NIKE”, the Swoosh emblem, Air Jordan, Air Force 1, Air Max, Dunk,
              Pegasus, Vomero, Alphafly, Vaporfly, Metcon, Mercurial, ZoomX,
              Flyknit, ReactX, and associated product marks belong exclusively
              to Nike, Inc. Official product links point directly to nike.com.
            </p>
          </div>

          <div>
            <h3 className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400 mb-1.5">
              Interactive 3D Configurator Notice
            </h3>
            <p>
              Custom sneaker finishes created inside the 3D Sneaker Studio are
              interactive visual concepts only and are not linked to official
              Nike By You manufacturing or e-commerce checkout.
            </p>
          </div>

          <div>
            <h3 className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400 mb-1.5">
              Privacy & Local Telemetry
            </h3>
            <p>
              This application runs entirely in your browser without third-party
              advertising trackers, cookies, or personal data collection.
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-white text-zinc-950 text-xs font-semibold uppercase tracking-wider rounded cursor-pointer hover:bg-zinc-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
