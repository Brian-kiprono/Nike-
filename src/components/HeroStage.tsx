import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDown,
  ChevronDown,
  ChevronUp,
  Layers,
  RotateCw,
  Sliders,
} from 'lucide-react';
import {
  HERO_PRESETS,
  type SneakerSilhouette,
  type StudioEnvironment,
} from '../data/catalog';
import {
  SneakerViewport,
  type CameraPreset,
  type SneakerViewportRef,
} from '../three/SneakerViewport';

interface HeroStageProps {
  onExploreShowroom: () => void;
  onOpenConfigurator: (silhouette: SneakerSilhouette) => void;
}

const HERO_SILHOUETTES: SneakerSilhouette[] = [
  'jordan1',
  'airmax1',
  'alphafly',
  'pegasus',
];

export function HeroStage({
  onExploreShowroom,
  onOpenConfigurator,
}: HeroStageProps) {
  const [silhouette, setSilhouette] = useState<SneakerSilhouette>('jordan1');
  const [environment, setEnvironment] = useState<StudioEnvironment>('studio');
  const [explode, setExplode] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('threeQuarter');
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const viewportRef = useRef<SneakerViewportRef>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !headlineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, headlineRef);

    return () => ctx.revert();
  }, []);

  const currentPreset = HERO_PRESETS[silhouette];

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[680px] max-h-[1040px] bg-[#070709] overflow-hidden pt-16"
    >
      {/* Full-Viewport Isolated 3D WebGL Canvas */}
      <div className="absolute inset-0 top-16">
        <SneakerViewport
          ref={viewportRef}
          silhouette={silhouette}
          palette={currentPreset.palette}
          environment={environment}
          explodeAmount={explode}
          autoRotate={autoRotate}
          cameraPreset={cameraPreset}
          fallbackImage="/src/assets/images/nike_air_jordan_1_heritage_1795711799939.jpg"
          ariaLabel={`Interactive 3D model of ${currentPreset.label}`}
        />
      </div>

      {/* Subtle architectural vignette ensuring text legibility without hiding the 3D sneaker */}
      <div
        className="pointer-events-none absolute inset-x-0 top-16 h-48 bg-gradient-to-b from-[#070709]/85 via-[#070709]/30 to-transparent"
        aria-hidden="true"
      />

      {/* Minimalist Top-Left Editorial Headline & Single Prominent CTA */}
      <div
        ref={headlineRef}
        className="pointer-events-none relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 pt-8 md:pt-12 flex flex-col items-start"
      >
        <p className="hero-reveal font-mono-tabular text-xs tracking-widest uppercase text-zinc-400">
          {currentPreset.label} · {currentPreset.palette.name}
        </p>
        <h1 className="hero-reveal font-display text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white leading-[0.9] mt-2 text-balance">
          MOVE BEYOND.
        </h1>
        <p className="hero-reveal text-sm md:text-base text-zinc-300 mt-3 max-w-md">
          {currentPreset.subtitle}. Drag to inspect every stitch, angle, and
          cushioning layer in real-time 3D.
        </p>
        <div className="hero-reveal pointer-events-auto mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={onExploreShowroom}
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-white text-zinc-950 font-semibold text-sm rounded-md hover:bg-zinc-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
          >
            <span>Explore Showroom</span>
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onOpenConfigurator(silhouette)}
            className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 border border-white/15 text-zinc-100 font-medium text-sm rounded-md hover:border-white/40 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
          >
            <Sliders className="w-4 h-4 text-[#E11D48]" />
            <span>Customize in 3D</span>
          </button>
        </div>
      </div>

      {/* Collapsible Bottom Control Dock (Zero Center Occlusion) */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 w-[min(940px,94vw)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-zinc-950/95 border border-white/15 border-b-0 rounded-t-md text-[11px] font-mono-tabular uppercase tracking-wider text-zinc-300 hover:text-white transition-colors cursor-pointer"
          aria-expanded={!dockCollapsed}
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Show Studio Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full bg-zinc-950/95 border border-white/15 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-4 shadow-2xl">
            {/* Silhouette Switcher */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
              {HERO_SILHOUETTES.map((key) => {
                const active = silhouette === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSilhouette(key)}
                    className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-zinc-950'
                        : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white'
                    }`}
                  >
                    {HERO_PRESETS[key].label}
                  </button>
                );
              })}
            </div>

            {/* Camera Angle, Explode, Turntable, Environment */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded">
                {(
                  [
                    ['threeQuarter', '3/4'],
                    ['profile', 'Side'],
                    ['heel', 'Heel'],
                    ['top', 'Top'],
                  ] as [CameraPreset, string][]
                ).map(([preset, label]) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setCameraPreset(preset);
                      viewportRef.current?.setCameraPreset(preset);
                    }}
                    className={`px-2.5 py-1 text-[11px] font-mono-tabular rounded whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      cameraPreset === preset
                        ? 'bg-[#E11D48] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setExplode((e) => (e > 0.1 ? 0 : 0.72))}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  explode > 0.1
                    ? 'bg-[#E11D48] text-white'
                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                }`}
                aria-pressed={explode > 0.1}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{explode > 0.1 ? 'Assemble' : 'Explode'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((r) => !r)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  autoRotate
                    ? 'bg-zinc-800 text-white border border-white/20'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
                aria-pressed={autoRotate}
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Orbit</span>
              </button>

              <select
                aria-label="Hero 3D Environment"
                value={environment}
                onChange={(e) =>
                  setEnvironment(e.target.value as StudioEnvironment)
                }
                className="bg-zinc-900 border border-white/10 text-zinc-200 text-xs rounded px-2.5 py-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E11D48]"
              >
                <option value="studio">Obsidian Studio</option>
                <option value="basketball">Hardwood Court</option>
                <option value="running">Crimson Track</option>
                <option value="football">Stadium Pitch</option>
                <option value="lab">Innovation Lab</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
