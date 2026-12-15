import { useState, useEffect, useRef, useCallback } from 'react';

interface PageResponse<T> {
  content: T[];
  last: boolean;
}

export function useInfiniteScroll<T>(
  fetchFn: (page: number) => Promise<PageResponse<T>>,
  mapper: (item: T) => any
) {
  const [items, setItems] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLoadingRef = useRef(false);
  const loadedIdsRef = useRef<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  const lastItemRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingRef.current) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [hasMore]
  );

  useEffect(() => {
    const fetchData = async () => {
      if (isLoadingRef.current || !hasMore) return;

      isLoadingRef.current = true;
      setIsLoading(true);

      try {
        const data = await fetchFn(page);

        const uniqueItems = data.content.filter((item) => {
          const id = (item as any).id;
          if (loadedIdsRef.current.has(id)) return false;
          loadedIdsRef.current.add(id);
          return true;
        });

        const mappedData = uniqueItems.map(mapper);

        setItems((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const newItems = mappedData.filter((m: any) => !existingIds.has(m.id));
          return [...prev, ...newItems];
        });

        setHasMore(!data.last);
      } catch {
        setError('Failed to load data');
      } finally {
        isLoadingRef.current = false;
        setIsLoading(false);
      }
    };

    fetchData();
  }, [page, hasMore]);

  return { items, hasMore, isLoading, error, lastItemRef };
}
