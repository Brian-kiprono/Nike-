import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ATHLETES, type SneakerSilhouette } from '../data/catalog';
import { MediaFrame } from './MediaFrame';

interface AthletesSectionProps {
  onInspectSilhouette: (silhouette: SneakerSilhouette) => void;
}

export function AthletesSection({ onInspectSilhouette }: AthletesSectionProps) {
  const [sportFilter, setSportFilter] = useState<string>('All');

  const sports = useMemo(
    () => ['All', ...Array.from(new Set(ATHLETES.map((a) => a.sport)))],
    []
  );

  const visibleAthletes = useMemo(
    () =>
      sportFilter === 'All'
        ? ATHLETES
        : ATHLETES.filter((a) => a.sport === sportFilter),
    [sportFilter]
  );

  return (
    <section
      id="athletes"
      className="bg-[#09090b] text-zinc-100 border-t border-white/10 py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400">
              Verified Sporting Icons
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mt-2 text-balance">
              Athletes & Sport
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {sports.map((sport) => (
              <button
                key={sport}
                type="button"
                onClick={() => setSportFilter(sport)}
                className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  sportFilter === sport
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                {sport}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleAthletes.map((athlete) => (
            <article
              key={athlete.id}
              className="rounded-lg border border-white/10 bg-zinc-950 overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-zinc-900 relative overflow-hidden">
                <MediaFrame
                  src={athlete.image}
                  alt={`${athlete.name} — ${athlete.sport}`}
                  className="w-full h-full object-cover"
                  fallbackTitle={athlete.name}
                  fallbackSubtitle={athlete.sport}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#E11D48]">
                    {athlete.sport}
                  </p>
                  <h3 className="font-display text-3xl font-bold text-white mt-0.5">
                    {athlete.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tabular text-xs text-zinc-400">
                    {athlete.highlights}
                  </p>
                  <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                    {athlete.legacy}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-zinc-400">
                    {athlete.footwear}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectSilhouette(athlete.silhouette)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#E11D48] transition-colors cursor-pointer"
                  >
                    <span>Explore 3D</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
