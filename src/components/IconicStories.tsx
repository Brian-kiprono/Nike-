import React, { useState } from 'react';
import { Box } from 'lucide-react';
import { ICONIC_STORIES, type SneakerSilhouette } from '../data/catalog';
import { MediaFrame } from './MediaFrame';

interface IconicStoriesProps {
  onInspectSilhouette: (silhouette: SneakerSilhouette) => void;
}

export function IconicStories({ onInspectSilhouette }: IconicStoriesProps) {
  const [activeId, setActiveId] = useState(ICONIC_STORIES[4].id); // Default to Air Max 1
  const activeStory =
    ICONIC_STORIES.find((s) => s.id === activeId) ?? ICONIC_STORIES[0];

  return (
    <section
      id="stories"
      className="bg-[#09090b] text-zinc-100 border-t border-white/10 py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400">
              Design Archive
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mt-2 text-balance">
              Iconic Product Stories
            </h2>
          </div>

          {/* Silhouette Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {ICONIC_STORIES.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => setActiveId(story.id)}
                className={`px-3.5 py-2 rounded text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  story.id === activeStory.id
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <span className="font-mono-tabular text-[11px] opacity-60 mr-1.5">
                  {story.year}
                </span>
                <span>{story.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Editorial Feature */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-lg overflow-hidden aspect-[4/3] bg-zinc-900 border border-white/10">
            <MediaFrame
              src={activeStory.image}
              alt={`${activeStory.title} archival visual`}
              className="w-full h-full object-cover"
              fallbackTitle={activeStory.title}
              fallbackSubtitle={activeStory.year}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-2 font-mono-tabular text-xs text-zinc-400">
                <span>{activeStory.year}</span>
                <span aria-hidden="true">·</span>
                <span>Designed by {activeStory.designer}</span>
              </div>
              <h3 className="font-display text-5xl md:text-6xl font-bold text-white mt-3">
                {activeStory.title}
              </h3>
              <p className="text-base text-zinc-200 mt-5 leading-relaxed">
                {activeStory.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 pt-6 border-t border-white/10">
                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#E11D48]">
                    Breakthrough Innovation
                  </p>
                  <p className="text-sm text-zinc-300 mt-1.5">
                    {activeStory.innovation}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-400">
                    Cultural & Sport Legacy
                  </p>
                  <p className="text-sm text-zinc-300 mt-1.5">
                    {activeStory.legacy}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={() => onInspectSilhouette(activeStory.silhouette)}
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-white text-zinc-950 text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <Box className="w-4 h-4" />
                <span>Inspect {activeStory.title} in 3D Studio</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
