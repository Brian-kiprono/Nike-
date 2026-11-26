import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Department } from '../data/catalog';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectDepartment: (dept: Department) => void;
  onOpenLegal: () => void;
}

export function Footer({
  onNavigateSection,
  onSelectDepartment,
  onOpenLegal,
}: FooterProps) {
  return (
    <footer className="bg-[#050507] text-zinc-400 border-t border-white/10 py-16">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5 text-white mb-4">
              <svg
                viewBox="0 0 120 44"
                className="w-8 h-3 fill-white"
                aria-hidden="true"
              >
                <path d="M119.2 1.4C96.4 10.6 46.8 29.3 25.1 35.1c-10.7 2.9-18.8 1.5-21.6-4.5-2.7-5.8 0.3-15.2 9.4-27.7-4.8 6.4-7.8 13.7-5.7 18.8 2.2 5.4 9.7 6.3 19.6 3.5C47.7 19.3 95.3 5.2 119.2 1.4z" />
              </svg>
              <span className="font-display text-lg font-bold tracking-wider uppercase">
                Nike — Move Beyond
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
              Independent, unofficial 3D digital brand concept showcasing
              procedural footwear visualization, interactive engineering layers,
              and sport storytelling.
            </p>
          </div>

          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
              Showroom
            </p>
            <ul className="space-y-2 text-xs">
              {(['New Releases', 'Men', 'Women', 'Kids'] as Department[]).map(
                (dept) => (
                  <li key={dept}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDepartment(dept);
                        onNavigateSection('showroom');
                      }}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {dept}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
              Experiences
            </p>
            <ul className="space-y-2 text-xs">
              {[
                { label: '3D Sneaker Configurator', id: 'configurator' },
                { label: 'Sport Collections', id: 'collections' },
                { label: 'Iconic Product Stories', id: 'stories' },
                { label: 'Innovation Lab', id: 'innovation' },
                { label: 'Brand Story (1964–2024)', id: 'timeline' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(link.id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
              Legal & Official
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onOpenLegal}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy & Unofficial Concept Notice
                </button>
              </li>
              <li>
                <a
                  href="https://www.nike.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Visit Official Nike.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            Unofficial Creative Concept · Code licensed under MIT · All Nike
            trademarks belong to Nike, Inc.
          </p>
          <button
            type="button"
            onClick={() => onNavigateSection('hero')}
            className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
