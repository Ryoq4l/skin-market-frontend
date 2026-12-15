import { useEffect, useMemo, useRef, useState } from 'react';
import type { CatalogFilters } from '../api/catalog';

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function useCatalogFilters() {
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

  const changeFloatRange = ([lo, hi]: [number, number]) => {
    setMinFloat(lo.toFixed(2));
    setMaxFloat(hi.toFixed(2));
  };

  const commitFloatRange = ([lo, hi]: [number, number]) => {
    const loStr = lo.toFixed(2);
    const hiStr = hi.toFixed(2);
    setMinFloat(loStr);
    setMaxFloat(hiStr);
    setAppliedMinFloat(loStr);
    setAppliedMaxFloat(hiStr);
  };

  const changeMinFloat = (value: string) => {
    setMinFloat(value);
    setAppliedMinFloat(value);
  };

  const changeMaxFloat = (value: string) => {
    setMaxFloat(value);
    setAppliedMaxFloat(value);
  };

  return {
    search,
    setSearch,
    searchRef,
    weapon,
    setWeapon,
    rarity,
    setRarity,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    minFloat,
    maxFloat,
    sliderMin,
    sliderMax,
    changeFloatRange,
    commitFloatRange,
    changeMinFloat,
    changeMaxFloat,
    sort,
    setSort,
    resetFilters,
    filters,
    filterKey,
  };
}
