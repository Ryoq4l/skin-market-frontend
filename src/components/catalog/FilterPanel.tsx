import type { RefObject } from 'react';
import FilterSection from './FilterSection';
import WearFilter from './WearFilter';
import { RARITIES, WEAPONS } from './constants';
import { fieldLabelClass, inputClass, inputWithIconClass } from './filterStyles';

interface FilterPanelProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchRef: RefObject<HTMLInputElement | null>;
  weapon: string;
  onWeaponChange: (value: string) => void;
  rarity: string;
  onRarityChange: (value: string) => void;
  minPrice: string;
  onMinPriceChange: (value: string) => void;
  maxPrice: string;
  onMaxPriceChange: (value: string) => void;
  minFloat: string;
  maxFloat: string;
  sliderMin: number;
  sliderMax: number;
  onFloatRangeChange: (value: [number, number]) => void;
  onFloatRangeCommit: (value: [number, number]) => void;
  onMinFloatChange: (value: string) => void;
  onMaxFloatChange: (value: string) => void;
  onReset: () => void;
}

export default function FilterPanel({
  search,
  onSearchChange,
  searchRef,
  weapon,
  onWeaponChange,
  rarity,
  onRarityChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
  minFloat,
  maxFloat,
  sliderMin,
  sliderMax,
  onFloatRangeChange,
  onFloatRangeCommit,
  onMinFloatChange,
  onMaxFloatChange,
  onReset,
}: FilterPanelProps) {
  return (
    <aside className="bg-[#212125] border border-[#4E4E50]/40 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white font-semibold text-base uppercase tracking-[0.12em]">Filters</h2>
        <button
          type="button"
          onClick={onReset}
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
          onChange={(e) => onSearchChange(e.target.value)}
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
            onChange={(e) => onWeaponChange(e.target.value)}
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
            onChange={(e) => onRarityChange(e.target.value)}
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
                  onChange={(e) => onMinPriceChange(e.target.value)}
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
                  onChange={(e) => onMaxPriceChange(e.target.value)}
                  className={inputWithIconClass}
                />
              </div>
            </div>
          </div>
        </FilterSection>

        <FilterSection title="Wear">
          <WearFilter
            minFloat={minFloat}
            maxFloat={maxFloat}
            sliderMin={sliderMin}
            sliderMax={sliderMax}
            onRangeChange={onFloatRangeChange}
            onRangeCommit={onFloatRangeCommit}
            onMinChange={onMinFloatChange}
            onMaxChange={onMaxFloatChange}
          />
        </FilterSection>
      </div>
    </aside>
  );
}
