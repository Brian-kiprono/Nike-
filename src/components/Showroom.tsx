import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Box, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  PRODUCTS,
  type Department,
  type ProductCategory,
  type ProductItem,
  type SneakerSilhouette,
} from '../data/catalog';
import { MediaFrame } from './MediaFrame';
import { SneakerViewport } from '../three/SneakerViewport';

interface ShowroomProps {
  activeDepartment: Department | 'All';
  onDepartmentChange: (dept: Department | 'All') => void;
  activeSportFilter: string | 'All';
  onSportFilterChange: (sport: string | 'All') => void;
  onInspectProduct: (product: ProductItem) => void;
  onOpenConfigurator: (silhouette: SneakerSilhouette) => void;
}

const DEPARTMENTS: (Department | 'All')[] = [
  'All',
  'New Releases',
  'Men',
  'Women',
  'Kids',
];
const CATEGORIES: (ProductCategory | 'All')[] = [
  'All',
  'Footwear',
  'Apparel',
  'Accessories',
];
const SPORTS = ['All', 'Running', 'Basketball', 'Football', 'Training', 'Lifestyle'];

export function Showroom({
  activeDepartment,
  onDepartmentChange,
  activeSportFilter,
  onSportFilterChange,
  onInspectProduct,
  onOpenConfigurator,
}: ShowroomProps) {
  const [category, setCategory] = useState<ProductCategory | 'All'>('All');
  const [query, setQuery] = useState('');
  const [focusedProductId, setFocusedProductId] = useState<string>('air-jordan-1-high');
  const [focusedColorIdx, setFocusedColorIdx] = useState<number>(0);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      if (
        activeDepartment !== 'All' &&
        !item.departments.includes(activeDepartment)
      ) {
        return false;
      }
      if (category !== 'All' && item.category !== category) {
        return false;
      }
      if (activeSportFilter !== 'All' && item.sport !== activeSportFilter) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${item.name} ${item.family} ${item.sport} ${item.category} ${item.tagline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeDepartment, category, activeSportFilter, query]);

  const focusedProduct = useMemo(
    () =>
      PRODUCTS.find((p) => p.id === focusedProductId) ??
      filteredProducts[0] ??
      PRODUCTS[0],
    [focusedProductId, filteredProducts]
  );

  const focusedPalette =
    focusedProduct.colorways[focusedColorIdx] ?? focusedProduct.colorways[0];

  const handleSelectCard = (product: ProductItem) => {
    setFocusedProductId(product.id);
    setFocusedColorIdx(0);
    onInspectProduct(product);
  };

  return (
    <section
      id="showroom"
      className="bg-[#09090b] text-zinc-100 border-t border-white/10 py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-zinc-400">
              Interactive Flagship Gallery
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mt-2 text-balance">
              The Product Showroom
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter silhouettes, apparel, sport..."
              aria-label="Filter showroom products"
              className="w-full pl-10 pr-9 py-2.5 bg-zinc-900 border border-white/15 rounded-md text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E11D48]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Live Interactive 3D Showroom Focus Stage */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/10 rounded-lg overflow-hidden bg-zinc-950">
          <div className="lg:col-span-7 h-[360px] sm:h-[440px] lg:h-[500px] bg-[#070709] relative">
            {focusedProduct.silhouette ? (
              <SneakerViewport
                silhouette={focusedProduct.silhouette}
                palette={focusedPalette}
                environment={
                  focusedProduct.sport === 'Basketball'
                    ? 'basketball'
                    : focusedProduct.sport === 'Running'
                    ? 'running'
                    : focusedProduct.sport === 'Football'
                    ? 'football'
                    : 'studio'
                }
                autoRotate={true}
                fallbackImage={focusedProduct.image}
                ariaLabel={`3D showroom preview of ${focusedProduct.name}`}
              />
            ) : (
              <MediaFrame
                src={focusedProduct.image}
                alt={focusedProduct.name}
                className="w-full h-full object-cover"
                fallbackTitle={focusedProduct.name}
                fallbackSubtitle={focusedProduct.family}
              />
            )}
          </div>

          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 bg-zinc-950">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tabular text-zinc-400">
                <span>{focusedProduct.family}</span>
                <span aria-hidden="true">·</span>
                <span>{focusedProduct.sport}</span>
                <span aria-hidden="true">·</span>
                <span>{focusedProduct.category}</span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-white mt-2">
                {focusedProduct.name}
              </h3>
              <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                {focusedProduct.description}
              </p>

              {/* Colorway Swatches */}
              <div className="mt-6">
                <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">
                  Colorway · {focusedPalette.name}
                </p>
                <div className="flex items-center gap-2.5">
                  {focusedProduct.colorways.map((cw, idx) => (
                    <button
                      key={cw.name}
                      type="button"
                      onClick={() => setFocusedColorIdx(idx)}
                      aria-label={`Select ${cw.name} colorway`}
                      className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer flex items-center justify-center ${
                        focusedColorIdx === idx
                          ? 'border-[#E11D48] scale-110'
                          : 'border-white/20 hover:border-white/50'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${cw.upper} 50%, ${cw.overlay} 50%)`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Technical Specs */}
              <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                {focusedProduct.details.slice(0, 3).map((detail) => (
                  <li
                    key={detail}
                    className="text-xs text-zinc-400 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-zinc-500 rounded-full shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onInspectProduct(focusedProduct)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-zinc-950 text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <Box className="w-3.5 h-3.5" />
                <span>Inspect Full Detail</span>
              </button>
              {focusedProduct.silhouette && (
                <button
                  type="button"
                  onClick={() => onOpenConfigurator(focusedProduct.silhouette!)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-white/15 text-zinc-200 text-xs font-semibold uppercase tracking-wider rounded-md hover:border-white/40 transition-colors cursor-pointer"
                >
                  <span>Customize</span>
                </button>
              )}
              <a
                href={focusedProduct.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white ml-auto py-2"
              >
                <span>Nike.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="mt-12 flex flex-col gap-4 pb-6 border-b border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Department Tabs */}
            <div className="flex items-center gap-1 p-1 bg-zinc-900 rounded-md overflow-x-auto max-w-full">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => onDepartmentChange(dept)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeDepartment === dept
                      ? 'bg-white text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-1 p-1 bg-zinc-900 rounded-md">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-[#E11D48] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sport Filter */}
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-tabular text-zinc-500 shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Sport:</span>
            </span>
            {SPORTS.map((sport) => (
              <button
                key={sport}
                type="button"
                onClick={() => onSportFilterChange(sport)}
                className={`text-xs font-medium px-2.5 py-1 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeSportFilter === sport
                    ? 'text-white bg-zinc-800 border border-white/20'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {sport}
              </button>
            ))}
            <span className="ml-auto font-mono-tabular text-xs text-zinc-500 shrink-0">
              {filteredProducts.length} items
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center border border-white/10 rounded-lg mt-8 bg-zinc-950">
            <p className="font-display text-2xl text-white">
              No matching products in this filter
            </p>
            <p className="text-sm text-zinc-400 mt-2">
              Reset department or sport filters to view the full Nike archive.
            </p>
            <button
              type="button"
              onClick={() => {
                onDepartmentChange('All');
                onSportFilterChange('All');
                setCategory('All');
                setQuery('');
              }}
              className="mt-5 px-4 py-2 bg-white text-zinc-950 text-xs font-semibold rounded cursor-pointer hover:bg-zinc-200"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const isFocused = product.id === focusedProduct.id;
              return (
                <article
                  key={product.id}
                  className={`group rounded-lg border transition-all duration-200 bg-zinc-950 overflow-hidden flex flex-col ${
                    isFocused
                      ? 'border-[#E11D48]/70'
                      : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectCard(product)}
                    className="text-left w-full flex-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                  >
                    <div className="relative w-full aspect-[4/3] bg-zinc-900 overflow-hidden">
                      {product.image ? (
                        <MediaFrame
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          fallbackTitle={product.name}
                          fallbackSubtitle={product.family}
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950 p-6">
                          <svg
                            viewBox="0 0 120 44"
                            className="w-16 h-6 fill-zinc-700 group-hover:fill-zinc-400 transition-colors mb-3"
                            aria-hidden="true"
                          >
                            <path d="M119.2 1.4C96.4 10.6 46.8 29.3 25.1 35.1c-10.7 2.9-18.8 1.5-21.6-4.5-2.7-5.8 0.3-15.2 9.4-27.7-4.8 6.4-7.8 13.7-5.7 18.8 2.2 5.4 9.7 6.3 19.6 3.5C47.7 19.3 95.3 5.2 119.2 1.4z" />
                          </svg>
                          <span className="font-display text-2xl font-bold text-zinc-200 tracking-wide">
                            {product.family}
                          </span>
                          <span className="font-mono-tabular text-[11px] text-zinc-500 mt-1">
                            Interactive 3D Model Ready
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                          <span>{product.family}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.sport}</span>
                          {product.isNew && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#E11D48] font-medium">
                                New
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-white mt-1.5 group-hover:text-zinc-200">
                          {product.name}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2">
                          {product.tagline}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                        <div className="flex items-center gap-1.5">
                          {product.colorways.map((cw) => (
                            <span
                              key={cw.name}
                              className="w-3 h-3 rounded-full border border-white/25"
                              style={{ backgroundColor: cw.overlay }}
                              title={cw.name}
                            />
                          ))}
                        </div>
                        <span className="font-mono-tabular text-zinc-300 group-hover:text-white">
                          {product.silhouette ? 'Inspect 3D →' : 'View Details →'}
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
