import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_TIMELINE } from '../data/catalog';
import { MediaFrame } from './MediaFrame';

gsap.registerPlugin(ScrollTrigger);

export function BrandTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.timeline-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="bg-[#070709] text-zinc-100 border-t border-white/10 py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="pb-10 border-b border-white/10">
          <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400">
            1964 — Present · Verified Milestones
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mt-2 text-balance">
            The Nike Brand Story
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRAND_TIMELINE.map((item) => (
            <article
              key={item.year}
              className="timeline-card rounded-lg border border-white/10 bg-zinc-950 overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-zinc-900 overflow-hidden relative">
                <MediaFrame
                  src={item.image}
                  alt={`${item.year} — ${item.title}`}
                  className="w-full h-full object-cover"
                  fallbackTitle={item.year}
                  fallbackSubtitle={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 font-display text-3xl font-bold text-white">
                  {item.year}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-500">
                    {item.location}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-white mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-2.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
