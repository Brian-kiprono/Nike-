import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { SneakerSilhouette } from '../data/catalog';
import { MediaFrame } from './MediaFrame';

interface CollectionsSectionProps {
  onSelectSport: (sport: string) => void;
  onInspectSilhouette: (silhouette: SneakerSilhouette) => void;
}

export function CollectionsSection({
  onSelectSport,
  onInspectSilhouette,
}: CollectionsSectionProps) {
  return (
    <section id="collections" className="bg-[#070709] text-zinc-100 border-t border-white/10">
      {/* Header Band */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 pt-20 md:pt-28 pb-12">
        <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400">
          Five Distinct Worlds
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mt-2 text-balance">
          Sport & Lifestyle Collections
        </h2>
      </div>

      {/* A. RUNNING — Kinetic Asymmetric Split */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 relative rounded-lg overflow-hidden aspect-[16/9] lg:aspect-auto lg:min-h-[460px] bg-zinc-900">
            <MediaFrame
              src="/src/assets/images/nike_running_track_editorial_1795711796379.jpg"
              alt="Sprinter in carbon-plated Nike racing shoes on crimson track"
              className="w-full h-full object-cover"
              fallbackTitle="Nike Running"
              fallbackSubtitle="Track & Marathon Velocity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="font-mono-tabular text-xs uppercase tracking-widest text-[#E11D48]">
                01 · Running
              </span>
              <h3 className="font-display text-4xl md:text-5xl font-bold text-white mt-1">
                Built for the Clock.
              </h3>
            </div>
          </div>

          <div className="lg:col-span-4 bg-zinc-950 border border-white/10 rounded-lg p-7 flex flex-col justify-between">
            <div>
              <p className="font-mono-tabular text-xs text-zinc-400 uppercase tracking-widest">
                Alphafly 3 · Vaporfly 3 · Pegasus 41 · Vomero 17
              </p>
              <p className="text-base text-zinc-200 mt-4 leading-relaxed">
                From daily road mileage in ReactX foam to marathon race day with
                ZoomX and full-length carbon-fiber Flyplates.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => onInspectSilhouette('alphafly')}
                className="w-full inline-flex items-center justify-between px-4 py-3 bg-white text-zinc-950 text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <span>Customize Alphafly 3 in 3D</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectSport('Running')}
                className="w-full inline-flex items-center justify-between px-4 py-3 bg-zinc-900 border border-white/15 text-zinc-200 text-xs font-semibold uppercase tracking-wider rounded-md hover:border-white/40 transition-colors cursor-pointer"
              >
                <span>Filter Running Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* B. BASKETBALL — Full-Bleed Arena Spotlight */}
      <div className="relative border-y border-white/10 bg-black overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 px-5 md:px-10 py-16 md:py-24 flex flex-col justify-center">
            <span className="font-mono-tabular text-xs uppercase tracking-widest text-amber-400">
              02 · Basketball
            </span>
            <h3 className="font-display text-5xl md:text-6xl font-bold text-white mt-2 text-balance">
              Above the Hardwood.
            </h3>
            <p className="text-sm md:text-base text-zinc-300 mt-4 max-w-md leading-relaxed">
              Four decades of court geometry, from the 1982 Air Force 1 cupsole
              to the Air Jordan 1 and modern responsive court traction.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectSport('Basketball')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white text-zinc-950 text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <span>Explore Basketball</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onInspectSilhouette('jordan1')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 border border-white/15 text-white text-xs font-semibold uppercase tracking-wider rounded-md hover:border-white/40 transition-colors cursor-pointer"
              >
                <span>3D Air Jordan 1</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[520px]">
            <MediaFrame
              src="/src/assets/images/nike_basketball_court_editorial_1795711796827.jpg"
              alt="Indoor hardwood basketball arena spotlight"
              className="w-full h-full object-cover"
              fallbackTitle="Nike Basketball"
              fallbackSubtitle="Hardwood Arena Spotlight"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/25 to-transparent" />
          </div>
        </div>
      </div>

      {/* C & D. FOOTBALL & TRAINING — Contrasting Dual Environment Spread */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* C. Football */}
          <article className="relative rounded-lg overflow-hidden border border-white/10 bg-zinc-950 flex flex-col">
            <div className="aspect-[16/9] relative overflow-hidden">
              <MediaFrame
                src="/src/assets/images/nike_football_pitch_editorial_1795711797744.jpg"
                alt="Nike football speed boots on wet stadium turf at night"
                className="w-full h-full object-cover"
                fallbackTitle="Nike Football"
                fallbackSubtitle="Mercurial Pitch Speed"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <span className="font-mono-tabular text-xs uppercase tracking-widest text-emerald-400">
                  03 · Football
                </span>
                <h3 className="font-display text-4xl font-bold text-white mt-1.5">
                  Turf Command Under Lights.
                </h3>
                <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                  Pitch-specific Air Zoom propulsion and Gripknit control tuned
                  for wet-turf acceleration and decisive cuts.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onSelectSport('Football')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-zinc-950 text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-zinc-200 cursor-pointer"
                >
                  <span>View Football</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onInspectSilhouette('mercurial')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-white/15 text-zinc-200 text-xs font-semibold uppercase tracking-wider rounded-md hover:border-white/40 cursor-pointer"
                >
                  <span>Inspect Boot 3D</span>
                </button>
              </div>
            </div>
          </article>

          {/* D. Training */}
          <article className="relative rounded-lg overflow-hidden border border-white/10 bg-zinc-950 flex flex-col">
            <div className="aspect-[16/9] relative overflow-hidden">
              <MediaFrame
                src="/src/assets/images/nike_training_gym_editorial_1795711799007.jpg"
                alt="Concrete strength training gym with Olympic barbell and Metcon footwear"
                className="w-full h-full object-cover"
                fallbackTitle="Nike Training"
                fallbackSubtitle="Metcon Strength Studio"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <span className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400">
                  04 · Training
                </span>
                <h3 className="font-display text-4xl font-bold text-white mt-1.5">
                  Anchored Power.
                </h3>
                <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                  Wide-heel Hyperlift geometry, rope-wrap durability, and
                  Dri-FIT ADV apparel built for heavy lifts and metabolic work.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onSelectSport('Training')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-zinc-950 text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-zinc-200 cursor-pointer"
                >
                  <span>View Training</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onInspectSilhouette('metcon')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-white/15 text-zinc-200 text-xs font-semibold uppercase tracking-wider rounded-md hover:border-white/40 cursor-pointer"
                >
                  <span>Inspect Metcon 3D</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* E. LIFESTYLE — Light Architectural Alabaster Contrast Gallery */}
      <div className="bg-[#f4f4f2] text-zinc-950 py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-600">
                05 · Lifestyle & Sportswear
              </span>
              <h3 className="font-display text-5xl md:text-6xl font-bold tracking-tight text-zinc-950 mt-2 text-balance">
                Form Beyond the Arena.
              </h3>
              <p className="text-base text-zinc-700 mt-4 leading-relaxed">
                Air Max 1, Air Force 1, Dunk, and Tech Fleece silhouettes
                translated for modern concrete architecture and everyday
                movement.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onSelectSport('Lifestyle')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-950 text-white text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <span>Explore Lifestyle</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onInspectSilhouette('airmax1')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-zinc-300 text-zinc-900 text-xs font-semibold uppercase tracking-wider rounded-md hover:border-zinc-900 transition-colors cursor-pointer"
                >
                  <span>3D Air Max 1</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 rounded-lg overflow-hidden aspect-[4/3] bg-zinc-200">
                <MediaFrame
                  src="/src/assets/images/nike_lifestyle_urban_editorial_1795711797768.jpg"
                  alt="Streetwear editorial in brutalist travertine pavilion"
                  className="w-full h-full object-cover"
                  fallbackTitle="Nike Lifestyle"
                  fallbackSubtitle="Urban Architecture"
                />
              </div>
              <div className="sm:col-span-5 rounded-lg overflow-hidden aspect-[4/3] sm:aspect-auto bg-zinc-200">
                <MediaFrame
                  src="/src/assets/images/nike_apparel_accessories_studio_1795711799880.jpg"
                  alt="Technical jacket, fleece hoodie, and ripstop duffel on travertine blocks"
                  className="w-full h-full object-cover"
                  fallbackTitle="Apparel & Carry"
                  fallbackSubtitle="Studio Lineup"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
