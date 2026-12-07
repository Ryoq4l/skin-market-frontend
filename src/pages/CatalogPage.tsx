import { useInfiniteScroll } from '../hooks/useInfiniteScroll.ts';
import Card from '../components/Card';
import { mapBackendListingToCardProps } from '../map/ListingPropsMap';
import type { BackendListing, ListingCardProps } from '../types/listing';

interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  last: boolean;
}

const PAGE_SIZE = 20;

const fetchCatalog = async (page: number): Promise<PageResponse<BackendListing>> => {
  const response = await fetch(`/api/v1/items?page=${page}&size=${PAGE_SIZE}`);
  if (!response.ok) {
    throw new Error(`HTTP ERROR!: ${response.status}`);
  }
  return response.json();
};

export default function CatalogPage() {
  const { items, hasMore, isLoading, error, lastItemRef } = useInfiniteScroll(
    fetchCatalog,
    mapBackendListingToCardProps,
    PAGE_SIZE
  );

  if (error && items.length === 0) {
    return <div className="text-red-400 text-center mt-20">{error}</div>;
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <div className="grid grid-cols-5 gap-4">
        {items.map((item: ListingCardProps, index: number) => (
          <div
            key={item.id}
            ref={index === items.length - 1 ? lastItemRef : null}
          >
            <Card {...item} />
          </div>
        ))}
      </div>

      {isLoading && (
        <div className="text-center py-8">
          <div className="inline-block w-8 h-8 border-4 border-zinc-700 border-t-orange-500 rounded-full animate-spin"></div>
          <p className="text-zinc-500 mt-2">Loading...</p>
        </div>
      )}

      {!hasMore && items.length > 0 && (
        <div className="text-center py-8 text-zinc-600">
          No more items
        </div>
      )}
    </div>
  );
}