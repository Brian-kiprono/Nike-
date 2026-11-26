import React, { useState } from 'react';
import { HERO_PRESETS, TECH_MODULES } from '../data/catalog';
import { SneakerViewport } from '../three/SneakerViewport';

export function InnovationLab() {
  const [selectedTechId, setSelectedTechId] = useState<string>('carbon-plate');
  const [explodeAmount, setExplodeAmount] = useState<number>(0.78);

  const activeTech =
    TECH_MODULES.find((t) => t.id === selectedTechId) ?? TECH_MODULES[0];

  const handleSelectTech = (id: string, targetExplode: number) => {
    setSelectedTechId(id);
    setExplodeAmount(targetExplode);
  };

  return (
    <section
      id="innovation"
      className="bg-[#0a0c10] text-zinc-100 border-t border-white/10 py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400">
              Nike Sport Research Lab · Exploded Architecture
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mt-2 text-balance">
              Technology & Innovation
            </h2>
          </div>

          <div className="flex items-center gap-4 bg-zinc-900 border border-white/15 rounded-md px-4 py-2.5">
            <label
              htmlFor="explode-slider"
              className="font-mono-tabular text-xs text-zinc-300 uppercase whitespace-nowrap"
            >
              Layer Separation ({Math.round(explodeAmount * 100)}%)
            </label>
            <input
              id="explode-slider"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={explodeAmount}
              onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
              className="w-32 sm:w-44 accent-[#E11D48] cursor-pointer"
            />
          </div>
        </div>

        {/* Interactive Exploded 3D Lab */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-white/10 rounded-lg overflow-hidden bg-zinc-950">
          <div className="lg:col-span-7 relative h-[420px] sm:h-[520px] lg:h-[600px] bg-[#0d1016]">
            <SneakerViewport
              silhouette="alphafly"
              palette={HERO_PRESETS.alphafly.palette}
              environment="lab"
              explodeAmount={explodeAmount}
              highlightLayer={activeTech.highlightPart}
              autoRotate={false}
              cameraPreset="profile"
              ariaLabel="Exploded 3D Innovation Laboratory sneaker cutaway"
            />

            {/* Subtle Layer Legend */}
            <div className="pointer-events-none absolute top-4 left-4 bg-zinc-950/90 border border-white/10 rounded px-3.5 py-2">
              <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#E11D48]">
                {activeTech.layer}
              </p>
              <p className="font-display text-xl font-semibold text-white">
                {activeTech.name}
              </p>
            </div>
          </div>

          {/* Technology Selector & Engineering Notes */}
          <div className="lg:col-span-5 p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400 mb-4">
                Select Engineering System
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {TECH_MODULES.map((tech) => {
                  const active = tech.id === activeTech.id;
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() =>
                        handleSelectTech(tech.id, tech.explodeTarget)
                      }
                      className={`text-left px-4 py-3 rounded-md border transition-colors cursor-pointer ${
                        active
                          ? 'bg-zinc-900 border-[#E11D48] text-white'
                          : 'bg-zinc-950 border-white/10 text-zinc-300 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xl font-semibold">
                          {tech.name}
                        </span>
                        <span className="font-mono-tabular text-[11px] text-zinc-400">
                          {tech.year}
                        </span>
                      </div>
                      <p className="font-mono-tabular text-[11px] text-zinc-500 mt-0.5">
                        {tech.layer}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-sm text-zinc-200 leading-relaxed">
                {activeTech.summary}
              </p>
              <p className="text-xs text-zinc-400 mt-3 leading-relaxed">
                {activeTech.mechanism}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
