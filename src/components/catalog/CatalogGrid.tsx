import { useCallback } from 'react';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import Card from '../Card';
import { mapBackendListingToCardProps } from '../../map/ListingPropsMap';
import { getCatalogPage } from '../../api/catalog';
import type { CatalogFilters } from '../../api/catalog';
import type { ListingCardProps } from '../../types/listing';
import { PAGE_SIZE } from './constants';

interface CatalogGridProps {
  filters: CatalogFilters;
}

export default function CatalogGrid({ filters }: CatalogGridProps) {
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
