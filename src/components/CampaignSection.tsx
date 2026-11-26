import React, { useState } from 'react';
import { MediaFrame } from './MediaFrame';

const LOOKBOOK_PLATES = [
  {
    id: 'plate-track',
    kicker: 'Campaign 01 · Dawn Track',
    title: 'Precision at Pace.',
    image: '/src/assets/images/nike_running_track_editorial_1795711796379.jpg',
    caption: 'Carbon-plated distance propulsion tested under stadium dusk.',
  },
  {
    id: 'plate-arena',
    kicker: 'Campaign 02 · Hardwood Arena',
    title: 'Gravity Suspended.',
    image: '/src/assets/images/nike_basketball_court_editorial_1795711796827.jpg',
    caption: 'Spotlit court geometry from 1982 leather cupsoles to modern flight.',
  },
  {
    id: 'plate-pitch',
    kicker: 'Campaign 03 · Wet Turf',
    title: 'First Step Velocity.',
    image: '/src/assets/images/nike_football_pitch_editorial_1795711797744.jpg',
    caption: 'Gripknit control and Air Zoom traction studs under night floodlights.',
  },
  {
    id: 'plate-concrete',
    kicker: 'Campaign 04 · Brutalist Form',
    title: 'Everyday Discipline.',
    image: '/src/assets/images/nike_lifestyle_urban_editorial_1795711797768.jpg',
    caption: 'Technical woven outerwear paired with clean architectural court leather.',
  },
];

export function CampaignSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = LOOKBOOK_PLATES[activeIdx];

  return (
    <section
      id="campaign"
      className="bg-[#070709] text-zinc-100 border-t border-white/10 py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400">
              Editorial Lookbook
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mt-2 text-balance">
              Move Beyond Campaign
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {LOOKBOOK_PLATES.map((plate, i) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-label={`View campaign plate ${i + 1}: ${plate.title}`}
                className={`px-3 py-1.5 rounded text-xs font-mono-tabular cursor-pointer transition-colors ${
                  i === activeIdx
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Full-Width Cinema Frame */}
        <div className="mt-8 relative rounded-lg overflow-hidden aspect-[16/9] max-h-[680px] w-full bg-zinc-900 border border-white/10">
          <MediaFrame
            src={current.image}
            alt={`${current.title} — ${current.caption}`}
            className="w-full h-full object-cover transition-opacity duration-300"
            fallbackTitle={current.title}
            fallbackSubtitle={current.kicker}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-300">
                {current.kicker}
              </p>
              <h3 className="font-display text-4xl md:text-6xl font-bold text-white mt-1">
                {current.title}
              </h3>
            </div>
            <p className="text-sm text-zinc-200 max-w-sm">{current.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
