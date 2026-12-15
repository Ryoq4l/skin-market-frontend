import { useCatalogFilters } from '../hooks/useCatalogFilters';
import CatalogGrid from '../components/catalog/CatalogGrid';
import FilterPanel from '../components/catalog/FilterPanel';
import SellPromoCard from '../components/catalog/SellPromoCard';
import SortBar from '../components/catalog/SortBar';

export default function CatalogPage() {
  const {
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
  } = useCatalogFilters();

  return (
    <div className="w-full px-4 py-8">
      <SortBar sort={sort} onSortChange={setSort} />

      <div className="grid grid-cols-1 lg:grid-cols-[27%_1fr] gap-6 items-start">
        <div className="flex flex-col gap-4 lg:sticky lg:top-[76px]">
          <FilterPanel
            search={search}
            onSearchChange={setSearch}
            searchRef={searchRef}
            weapon={weapon}
            onWeaponChange={setWeapon}
            rarity={rarity}
            onRarityChange={setRarity}
            minPrice={minPrice}
            onMinPriceChange={setMinPrice}
            maxPrice={maxPrice}
            onMaxPriceChange={setMaxPrice}
            minFloat={minFloat}
            maxFloat={maxFloat}
            sliderMin={sliderMin}
            sliderMax={sliderMax}
            onFloatRangeChange={changeFloatRange}
            onFloatRangeCommit={commitFloatRange}
            onMinFloatChange={changeMinFloat}
            onMaxFloatChange={changeMaxFloat}
            onReset={resetFilters}
          />
          <SellPromoCard />
        </div>

        <div className="min-w-0">
          <CatalogGrid key={filterKey} filters={filters} />
        </div>
      </div>
    </div>
  );
}
