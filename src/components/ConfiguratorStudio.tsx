import React, { useEffect, useRef, useState } from 'react';
import { Camera, RotateCcw } from 'lucide-react';
import {
  HERO_PRESETS,
  type MaterialFinish,
  type SneakerPalette,
  type SneakerSilhouette,
  type StudioEnvironment,
} from '../data/catalog';
import {
  SneakerViewport,
  type CameraPreset,
  type SneakerViewportRef,
} from '../three/SneakerViewport';

interface ConfiguratorStudioProps {
  initialSilhouette: SneakerSilhouette;
}

const CONFIG_SILHOUETTES: SneakerSilhouette[] = [
  'jordan1',
  'airmax1',
  'alphafly',
  'pegasus',
  'af1',
  'dunk',
];

const FINISH_OPTIONS: { id: MaterialFinish; label: string }[] = [
  { id: 'leather', label: 'Tumbled Leather' },
  { id: 'mesh', label: 'Engineered Mesh' },
  { id: 'flyknit', label: 'Flyknit Weave' },
  { id: 'suede', label: 'Suede Nubuck' },
  { id: 'carbon', label: 'Carbon Tech' },
];

const SWATCHES = [
  { name: 'Pure White', hex: '#fafafa' },
  { name: 'Alabaster', hex: '#e4e4e7' },
  { name: 'Obsidian', hex: '#18181b' },
  { name: 'Stealth Slate', hex: '#3f3f46' },
  { name: 'Crimson', hex: '#dc2626' },
  { name: 'Infrared', hex: '#e11d48' },
  { name: 'Cobalt', hex: '#2563eb' },
  { name: 'Volt', hex: '#84cc16' },
  { name: 'Championship Gold', hex: '#eab308' },
  { name: 'Gum Tan', hex: '#b45309' },
];

type PartKey = 'upper' | 'overlay' | 'swoosh' | 'midsole' | 'outsole' | 'laces';

const PART_TABS: { key: PartKey; label: string }[] = [
  { key: 'upper', label: 'Upper' },
  { key: 'overlay', label: 'Overlays' },
  { key: 'swoosh', label: 'Swoosh' },
  { key: 'midsole', label: 'Midsole' },
  { key: 'outsole', label: 'Outsole' },
  { key: 'laces', label: 'Laces' },
];

export function ConfiguratorStudio({
  initialSilhouette,
}: ConfiguratorStudioProps) {
  const [silhouette, setSilhouette] =
    useState<SneakerSilhouette>(initialSilhouette);
  const [palette, setPalette] = useState<SneakerPalette>(
    HERO_PRESETS[initialSilhouette].palette
  );
  const [activePart, setActivePart] = useState<PartKey>('upper');
  const [environment, setEnvironment] = useState<StudioEnvironment>('studio');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('threeQuarter');
  const [snapshotStatus, setSnapshotStatus] = useState<string | null>(null);

  const viewportRef = useRef<SneakerViewportRef>(null);

  useEffect(() => {
    setSilhouette(initialSilhouette);
    setPalette(HERO_PRESETS[initialSilhouette].palette);
  }, [initialSilhouette]);

  const handleSelectSilhouette = (s: SneakerSilhouette) => {
    setSilhouette(s);
    setPalette(HERO_PRESETS[s].palette);
  };

  const handleReset = () => {
    setPalette(HERO_PRESETS[silhouette].palette);
    setEnvironment('studio');
    setCameraPreset('threeQuarter');
    viewportRef.current?.setCameraPreset('threeQuarter');
  };

  const handleCapture = () => {
    const dataUrl = viewportRef.current?.captureSnapshot();
    if (!dataUrl) {
      setSnapshotStatus('Snapshot unavailable on this display');
      return;
    }
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `nike-move-beyond-${silhouette}-concept.png`;
    link.click();
    setSnapshotStatus('Studio PNG exported');
    window.setTimeout(() => setSnapshotStatus(null), 2600);
  };

  return (
    <section
      id="configurator"
      className="bg-[#070709] text-zinc-100 border-t border-white/10 py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400">
              Interactive 3D Customization Concept · Not Official Retail Fulfillment
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mt-2 text-balance">
              Bespoke 3D Sneaker Studio
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-white/15 rounded-md text-xs font-medium text-zinc-200 hover:border-white/40 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Design</span>
            </button>
            <button
              type="button"
              onClick={handleCapture}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-zinc-950 rounded-md text-xs font-semibold hover:bg-zinc-200 cursor-pointer transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{snapshotStatus ?? 'Export Snapshot'}</span>
            </button>
          </div>
        </div>

        {/* Studio Workspace */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-white/10 rounded-lg overflow-hidden bg-zinc-950">
          {/* 3D Canvas Stage */}
          <div className="lg:col-span-8 relative h-[420px] sm:h-[520px] lg:h-[620px] bg-[#070709]">
            <SneakerViewport
              ref={viewportRef}
              silhouette={silhouette}
              palette={palette}
              environment={environment}
              cameraPreset={cameraPreset}
              autoRotate={false}
              ariaLabel={`3D Sneaker Configurator for ${HERO_PRESETS[silhouette].label}`}
            />

            {/* Bottom Camera Preset Bar */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
              <div className="pointer-events-auto flex items-center gap-1 p-1 bg-zinc-950/95 border border-white/15 rounded-md">
                {(
                  [
                    ['threeQuarter', '3/4 Studio'],
                    ['profile', 'Side Profile'],
                    ['heel', 'Heel'],
                    ['top', 'Top'],
                    ['sole', 'Outsole'],
                  ] as [CameraPreset, string][]
                ).map(([preset, label]) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setCameraPreset(preset);
                      viewportRef.current?.setCameraPreset(preset);
                    }}
                    className={`px-3 py-1.5 text-xs font-mono-tabular rounded whitespace-nowrap shrink-0 cursor-pointer ${
                      cameraPreset === preset
                        ? 'bg-[#E11D48] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="pointer-events-auto flex items-center gap-2 bg-zinc-950/95 border border-white/15 rounded-md px-3 py-1.5">
                <span className="font-mono-tabular text-[11px] text-zinc-400 uppercase">
                  Stage
                </span>
                <select
                  aria-label="Configurator Stage Environment"
                  value={environment}
                  onChange={(e) =>
                    setEnvironment(e.target.value as StudioEnvironment)
                  }
                  className="bg-transparent text-xs text-white focus:outline-none cursor-pointer"
                >
                  <option value="studio" className="bg-zinc-950">
                    Obsidian Studio
                  </option>
                  <option value="basketball" className="bg-zinc-950">
                    Hardwood Court
                  </option>
                  <option value="running" className="bg-zinc-950">
                    Running Track
                  </option>
                  <option value="football" className="bg-zinc-950">
                    Stadium Pitch
                  </option>
                  <option value="lab" className="bg-zinc-950">
                    Innovation Lab
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Configuration Panel */}
          <div className="lg:col-span-4 p-6 md:p-7 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* 1. Base Silhouette */}
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-400 mb-2.5">
                  01. Base Silhouette
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CONFIG_SILHOUETTES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleSelectSilhouette(s)}
                      className={`px-3 py-2 text-left text-xs font-medium rounded border transition-colors cursor-pointer ${
                        silhouette === s
                          ? 'bg-white text-zinc-950 border-white font-semibold'
                          : 'bg-zinc-900 text-zinc-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {HERO_PRESETS[s].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Upper Material Finish */}
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-400 mb-2.5">
                  02. Upper Material Finish
                </p>
                <div className="flex flex-wrap gap-2">
                  {FINISH_OPTIONS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() =>
                        setPalette((prev) => ({ ...prev, material: f.id }))
                      }
                      className={`px-3 py-1.5 text-xs rounded border transition-colors cursor-pointer ${
                        palette.material === f.id
                          ? 'bg-[#E11D48] text-white border-[#E11D48]'
                          : 'bg-zinc-900 text-zinc-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Component & Colorway Palette */}
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-400 mb-2.5">
                  03. Component Finish Color
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {PART_TABS.map((part) => (
                    <button
                      key={part.key}
                      type="button"
                      onClick={() => setActivePart(part.key)}
                      className={`px-2.5 py-1 text-xs rounded cursor-pointer transition-colors ${
                        activePart === part.key
                          ? 'bg-zinc-200 text-zinc-950 font-semibold'
                          : 'bg-zinc-900 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {part.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-5 gap-2.5">
                  {SWATCHES.map((swatch) => {
                    const isSelected =
                      palette[activePart].toLowerCase() ===
                      swatch.hex.toLowerCase();
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        title={swatch.name}
                        aria-label={`Set ${activePart} color to ${swatch.name}`}
                        onClick={() =>
                          setPalette((prev) => ({
                            ...prev,
                            name: 'Custom Concept',
                            [activePart]: swatch.hex,
                            ...(activePart === 'swoosh'
                              ? { airPod: swatch.hex }
                              : {}),
                          }))
                        }
                        className={`h-10 rounded-md border-2 transition-transform cursor-pointer ${
                          isSelected
                            ? 'border-[#E11D48] scale-105'
                            : 'border-white/15 hover:border-white/45'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Concept Transparency Notice */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-zinc-400 leading-relaxed">
                Interactive Concept Studio: Designs created here demonstrate
                real-time PBR materials and footwear geometry and are not
                linked to official Nike By You purchasing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
