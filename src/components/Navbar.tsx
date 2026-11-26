import React, { useState } from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import type { Department } from '../data/catalog';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectDepartment: (dept: Department) => void;
  onOpenSearch: () => void;
  onOpenLegal: () => void;
}

const PRIMARY_LINKS = [
  { label: 'Showroom', target: 'showroom' },
  { label: '3D Studio', target: 'configurator' },
  { label: 'Collections', target: 'collections' },
  { label: 'Innovation', target: 'innovation' },
  { label: 'Stories', target: 'stories' },
];

export function Navbar({
  onNavigateSection,
  onSelectDepartment,
  onOpenSearch,
  onOpenLegal,
}: NavbarProps) {
  const [directoryOpen, setDirectoryOpen] = useState(false);

  const jumpTo = (id: string) => {
    setDirectoryOpen(false);
    onNavigateSection(id);
  };

  const pickDept = (dept: Department) => {
    setDirectoryOpen(false);
    onSelectDepartment(dept);
    onNavigateSection('showroom');
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-[#070709]/95 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              jumpTo('hero');
            }}
            className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
            aria-label="Nike Move Beyond Home"
          >
            <svg
              viewBox="0 0 120 44"
              className="w-9 h-3.5 fill-white"
              aria-hidden="true"
            >
              <path d="M119.2 1.4C96.4 10.6 46.8 29.3 25.1 35.1c-10.7 2.9-18.8 1.5-21.6-4.5-2.7-5.8 0.3-15.2 9.4-27.7-4.8 6.4-7.8 13.7-5.7 18.8 2.2 5.4 9.7 6.3 19.6 3.5C47.7 19.3 95.3 5.2 119.2 1.4z" />
            </svg>
            <span className="font-display text-xl font-bold tracking-wider uppercase">
              Nike
            </span>
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
          >
            {PRIMARY_LINKS.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo(item.target);
                }}
                className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#E11D48] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action (Directory & Search) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setDirectoryOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider uppercase bg-white text-zinc-950 rounded-md hover:bg-zinc-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
              aria-expanded={directoryOpen}
              aria-label="Open Navigation Index and Search"
            >
              {directoryOpen ? (
                <>
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="w-3.5 h-3.5" />
                  <span>Explore</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full Index & Department Directory Overlay */}
      {directoryOpen && (
        <div
          className="fixed inset-0 top-16 z-30 bg-[#070709]/98 border-t border-white/10 overflow-y-auto"
          role="dialog"
          aria-label="Site Directory and Quick Search"
        >
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
              <div>
                <p className="font-mono-tabular text-xs text-zinc-400 uppercase tracking-widest">
                  Flagship Directory
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-1">
                  Navigate the Nike Concept Universe
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDirectoryOpen(false);
                  onOpenSearch();
                }}
                className="inline-flex items-center gap-3 px-5 py-3 bg-zinc-900 border border-white/15 rounded-md text-sm text-zinc-200 hover:border-white/40 transition-colors cursor-pointer self-start"
              >
                <Search className="w-4 h-4 text-[#E11D48]" />
                <span>Search silhouettes, technologies, athletes</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10">
              {/* Departments */}
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-500 mb-4">
                  Departments
                </p>
                <ul className="space-y-3">
                  {(['New Releases', 'Men', 'Women', 'Kids'] as Department[]).map(
                    (dept) => (
                      <li key={dept}>
                        <button
                          type="button"
                          onClick={() => pickDept(dept)}
                          className="font-display text-2xl font-semibold text-zinc-200 hover:text-[#E11D48] transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>{dept}</span>
                          <ArrowUpRight className="w-4 h-4 opacity-50" />
                        </button>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* 3D & Product Experiences */}
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-500 mb-4">
                  Interactive 3D
                </p>
                <ul className="space-y-3">
                  {[
                    { label: 'Hero Studio Reveal', id: 'hero' },
                    { label: 'Product Showroom', id: 'showroom' },
                    { label: '3D Sneaker Configurator', id: 'configurator' },
                    { label: '3D Innovation Lab', id: 'innovation' },
                  ].map((link) => (
                    <li key={link.id}>
                      <button
                        type="button"
                        onClick={() => jumpTo(link.id)}
                        className="font-display text-2xl font-semibold text-zinc-200 hover:text-white transition-colors cursor-pointer"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Editorial & Sport */}
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-500 mb-4">
                  Sport & Editorial
                </p>
                <ul className="space-y-3">
                  {[
                    { label: 'Sport Collections', id: 'collections' },
                    { label: 'Iconic Product Stories', id: 'stories' },
                    { label: 'Athletes & Sport', id: 'athletes' },
                    { label: 'Campaign Lookbook', id: 'campaign' },
                  ].map((link) => (
                    <li key={link.id}>
                      <button
                        type="button"
                        onClick={() => jumpTo(link.id)}
                        className="font-display text-2xl font-semibold text-zinc-200 hover:text-white transition-colors cursor-pointer"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Brand & Legal */}
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-500 mb-4">
                  Heritage & Legal
                </p>
                <ul className="space-y-3">
                  <li>
                    <button
                      type="button"
                      onClick={() => jumpTo('timeline')}
                      className="font-display text-2xl font-semibold text-zinc-200 hover:text-white transition-colors cursor-pointer"
                    >
                      Brand Story (1964–2024)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setDirectoryOpen(false);
                        onOpenLegal();
                      }}
                      className="font-display text-2xl font-semibold text-zinc-200 hover:text-white transition-colors cursor-pointer"
                    >
                      Privacy & Legal Concept Notice
                    </button>
                  </li>
                </ul>
                <p className="mt-6 text-xs text-zinc-500 leading-relaxed">
                  Independent, unofficial Nike redesign concept. No official
                  Nike affiliation or checkout implied.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
