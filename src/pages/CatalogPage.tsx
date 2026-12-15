import { useEffect, useMemo, useState, useCallback, useRef } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll.ts';
import Card from '../components/Card';
import DualRangeSlider from '../components/DualRangeSlider';
import { mapBackendListingToCardProps } from '../map/ListingPropsMap';
import { getCatalogPage } from '../api/catalog';
import type { CatalogFilters } from '../api/catalog';
import type { ListingCardProps } from '../types/listing';

const PAGE_SIZE = 20;

const WEAPONS = [
  'AK-47', 'AUG', 'AWP', 'Bayonet', 'Bloodhound Gloves', 'Bowie Knife', 'Broken Fang Gloves',
  'Butterfly Knife', 'Classic Knife', 'CZ75-Auto', 'Desert Eagle', 'Driver Gloves', 'Dual Berettas',
  'Falchion Knife', 'FAMAS', 'Five-SeveN', 'Flip Knife', 'G3SG1', 'Galil AR', 'Glock-18', 'Gut Knife',
  'Hand Wraps', 'Huntsman Knife', 'Hydra Gloves', 'Karambit', 'Kukri Knife', 'M249', 'M4A1-S', 'M4A4',
  'M9 Bayonet', 'MAC-10', 'MAG-7', 'Moto Gloves', 'MP5-SD', 'MP7', 'MP9', 'Navaja Knife', 'Negev',
  'Nomad Knife', 'Nova', 'P2000', 'P250', 'P90', 'Paracord Knife', 'PP-Bizon', 'R8 Revolver',
  'Sawed-Off', 'SCAR-20', 'SG 553', 'Shadow Daggers', 'Skeleton Knife', 'Specialist Gloves',
  'Sport Gloves', 'SSG 08', 'Stiletto Knife', 'Survival Knife', 'Talon Knife', 'Tec-9', 'UMP-45',
  'Ursus Knife', 'USP-S', 'XM1014', 'Zeus x27',
];

const RARITIES = [
  'Consumer Grade',
  'Industrial Grade',
  'Mil-Spec Grade',
  'Restricted',
  'Classified',
  'Covert',
  'Extraordinary',
  'Contraband',
];

const WEAR_PRESETS = [
  { label: 'FN', min: 0.00, max: 0.07 },
  { label: 'MW', min: 0.07, max: 0.15 },
  { label: 'FT', min: 0.15, max: 0.38 },
  { label: 'WW', min: 0.38, max: 0.45 },
  { label: 'BS', min: 0.45, max: 1.00 },
] as const;

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price ↑' },
  { value: 'price_desc', label: 'Price ↓' },
] as const;

const FLOAT_GRADIENT =
  'linear-gradient(to right, #59c16f 0%, #8fd15a 25%, #d9c84f 45%, #e89a3c 65%, #C3073F 100%)';

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-t border-[#4E4E50]/30">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-3.5 cursor-pointer group"
      >
        <span className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-white group-hover:text-[#E6395D] transition-colors">
          {title}
        </span>
        <svg
          className={`w-4 h-4 text-[#8C8C92] transition-transform duration-200 ${open ? '' : 'rotate-180'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
      {open && <div className="pb-4">{children}</div>}
    </div>
  );
}

function CatalogGrid({ filters }: { filters: CatalogFilters }) {
  const fetchCatalog = useCallback(
    (page: number) => getCatalogPage(page, PAGE_SIZE, filters),
    [filters]
  );

  const { items, hasMore, isLoading, error, lastItemRef } = useInfiniteScroll(
    fetchCatalog,
    mapBackendListingToCardProps
  );

  if (error && items.length === 0) {
    return <div className="text-red-400 text-sm text-center mt-20">{error}</div>;
  }

  return (
    <>
      {items.length === 0 && !isLoading ? (
        <div className="text-[#8C8C92] text-sm text-center py-20">
          Nothing found
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {items.map((item: ListingCardProps, index: number) => (
            <div
              key={item.id}
              ref={index === items.length - 1 ? lastItemRef : null}
            >
              <Card {...item} />
            </div>
          ))}
        </div>
      )}

      {isLoading && (
        <div className="text-center py-8">
          <div className="inline-block w-7 h-7 border-2 border-[#4E4E50]/40 border-t-[#C3073F] rounded-full animate-spin"></div>
          <p className="text-[#8C8C92] text-sm mt-3">Loading...</p>
        </div>
      )}

      {!hasMore && items.length > 0 && (
        <div className="text-center py-8 text-[10px] uppercase tracking-[0.16em] text-[#74747A]">
          No more items
        </div>
      )}
    </>
  );
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export default function CatalogPage() {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [weapon, setWeapon] = useState('');
  const [rarity, setRarity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minFloat, setMinFloat] = useState('');
  const [maxFloat, setMaxFloat] = useState('');
  const [appliedMinFloat, setAppliedMinFloat] = useState('');
  const [appliedMaxFloat, setAppliedMaxFloat] = useState('');
  const [sort, setSort] = useState('relevance');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/') return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filters = useMemo<CatalogFilters>(() => {
    const f: CatalogFilters = { sort };
    if (debouncedSearch) f.search = debouncedSearch;
    if (weapon) f.weapon = weapon;
    if (rarity) f.rarity = rarity;
    const min = Number(minPrice);
    if (minPrice !== '' && !Number.isNaN(min)) f.minPrice = min;
    const max = Number(maxPrice);
    if (maxPrice !== '' && !Number.isNaN(max)) f.maxPrice = max;
    const minF = Number(appliedMinFloat);
    if (appliedMinFloat !== '' && !Number.isNaN(minF)) f.minFloat = minF;
    const maxF = Number(appliedMaxFloat);
    if (appliedMaxFloat !== '' && !Number.isNaN(maxF)) f.maxFloat = maxF;
    return f;
  }, [debouncedSearch, weapon, rarity, minPrice, maxPrice, appliedMinFloat, appliedMaxFloat, sort]);

  const filterKey = JSON.stringify(filters);

  const resetFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setWeapon('');
    setRarity('');
    setMinPrice('');
    setMaxPrice('');
    setMinFloat('');
    setMaxFloat('');
    setAppliedMinFloat('');
    setAppliedMaxFloat('');
    setSort('relevance');
  };

  const parsedMinFloat = minFloat !== '' ? Number(minFloat) : NaN;
  const parsedMaxFloat = maxFloat !== '' ? Number(maxFloat) : NaN;
  const rangeMin = Number.isNaN(parsedMinFloat) ? 0 : clamp(parsedMinFloat, 0, 1);
  const rangeMax = Number.isNaN(parsedMaxFloat) ? 1 : clamp(parsedMaxFloat, 0, 1);
  const sliderMin = Math.min(rangeMin, rangeMax);
  const sliderMax = Math.max(rangeMin, rangeMax);

  const handleFloatRange = ([lo, hi]: [number, number]) => {
    setMinFloat(lo.toFixed(2));
    setMaxFloat(hi.toFixed(2));
  };

  const applyFloatRange = (lo: number, hi: number) => {
    const loStr = lo.toFixed(2);
    const hiStr = hi.toFixed(2);
    setMinFloat(loStr);
    setMaxFloat(hiStr);
    setAppliedMinFloat(loStr);
    setAppliedMaxFloat(hiStr);
  };

  const commitFloatRange = ([lo, hi]: [number, number]) => applyFloatRange(lo, hi);

  const isPresetActive = (min: number, max: number) =>
    minFloat !== '' &&
    maxFloat !== '' &&
    Math.abs(Number(minFloat) - min) < 0.0001 &&
    Math.abs(Number(maxFloat) - max) < 0.0001;

  const inputClass =
    'w-full bg-[#2A2A2E] border border-[#4E4E50] rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-[#C3073F]';
  const inputWithIconClass =
    'w-full bg-[#2A2A2E] border border-[#4E4E50] rounded-lg pl-7 pr-3 py-2 text-sm text-white outline-none focus:border-[#C3073F]';
  const fieldLabelClass =
    'block text-[10px] uppercase tracking-[0.12em] font-medium text-[#8C8C92] mb-1.5';

  return (
    <div className="w-full px-4 py-8">
      <div className="flex flex-wrap items-center justify-end gap-2 mb-4">
        {SORT_OPTIONS.map((option) => {
          const active = sort === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setSort(option.value)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                active
                  ? 'bg-[#950740] text-white'
                  : 'bg-[#2A2A2E] text-[#B0B0B5] hover:bg-[#4E4E50] hover:text-white'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[27%_1fr] gap-6 items-start">
        <div className="flex flex-col gap-4 lg:sticky lg:top-[76px]">
        <aside className="bg-[#212125] border border-[#4E4E50]/40 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold text-base uppercase tracking-[0.12em]">Filters</h2>
            <button
              type="button"
              onClick={resetFilters}
              className="text-[10px] uppercase tracking-[0.12em] font-medium text-[#B0B0B5] hover:text-white transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>

          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C8C92] pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
              />
            </svg>
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for items..."
              className="w-full bg-[#2A2A2E] border border-[#4E4E50] rounded-lg pl-9 pr-10 py-2.5 text-sm text-white placeholder-[#8C8C92] outline-none focus:border-[#C3073F]"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded border border-[#4E4E50]/70 text-[10px] font-medium text-[#8C8C92]">
              /
            </span>
          </div>

          <div className="mt-4">
            <FilterSection title="Weapon">
              <select
                value={weapon}
                onChange={(e) => setWeapon(e.target.value)}
                className={inputClass}
              >
                <option value="">All weapons</option>
                {WEAPONS.map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </FilterSection>

            <FilterSection title="Rarity">
              <select
                value={rarity}
                onChange={(e) => setRarity(e.target.value)}
                className={inputClass}
              >
                <option value="">Any rarity</option>
                {RARITIES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </FilterSection>

            <FilterSection title="Price">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={fieldLabelClass}>From</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#8C8C92] pointer-events-none">
                      $
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className={inputWithIconClass}
                    />
                  </div>
                </div>
                <div>
                  <label className={fieldLabelClass}>To</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#8C8C92] pointer-events-none">
                      $
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="∞"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className={inputWithIconClass}
                    />
                  </div>
                </div>
              </div>
            </FilterSection>

            <FilterSection title="Wear">
              <div className="mb-4">
                <DualRangeSlider
                  min={0}
                  max={1}
                  step={0.01}
                  value={[sliderMin, sliderMax]}
                  onChange={handleFloatRange}
                  onCommit={commitFloatRange}
                  gradient={FLOAT_GRADIENT}
                  ticks={[0.07, 0.15, 0.38, 0.45]}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className={fieldLabelClass}>Minimum</label>
                  <input
                    type="number"
                    min="0"
                    max="1"
                    step="0.01"
                    placeholder="0.00"
                    value={minFloat}
                    onChange={(e) => {
                      setMinFloat(e.target.value);
                      setAppliedMinFloat(e.target.value);
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={fieldLabelClass}>Maximum</label>
                  <input
                    type="number"
                    min="0"
                    max="1"
                    step="0.01"
                    placeholder="1.00"
                    value={maxFloat}
                    onChange={(e) => {
                      setMaxFloat(e.target.value);
                      setAppliedMaxFloat(e.target.value);
                    }}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {WEAR_PRESETS.map((preset) => {
                  const active = isPresetActive(preset.min, preset.max);
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyFloatRange(preset.min, preset.max)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#950740] text-white'
                          : 'bg-[#2A2A2E] text-[#B0B0B5] hover:bg-[#4E4E50] hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </FilterSection>
          </div>
        </aside>

          <div className="relative overflow-hidden rounded-xl border border-[#4E4E50]/40 bg-[#212125] p-5">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#950740]/25 via-transparent to-transparent" />
            <div className="relative">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E6395D]">Sell skins</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">Got skins to sell?</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#8C8C92]">
                Sell directly from your inventory and get paid instantly to your balance.
              </p>
              <Link
                to="/sell"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#5A1C2E] via-[#621E33] to-[#6B2138] px-3 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition hover:brightness-105"
              >
                Open inventory
              </Link>
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <CatalogGrid key={filterKey} filters={filters} />
        </div>
      </div>
    </div>
  );
}
