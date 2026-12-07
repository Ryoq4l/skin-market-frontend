import { useState, useEffect, useRef, useCallback } from 'react';

interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  last: boolean;
}

export function useInfiniteScroll<T>(
  fetchFn: (page: number) => Promise<PageResponse<T>>,
  mapper: (item: T) => any,
  pageSize: number = 20
) {
  const [items, setItems] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Guard против двойного вызова fetch
  const isLoadingRef = useRef(false);
  // Set уже загруженных ID для дедупликации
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
      // Guard: не запускать, если уже идёт загрузка или больше нет данных
      if (isLoadingRef.current || !hasMore) return;

      isLoadingRef.current = true;
      setIsLoading(true);

      try {
        const data = await fetchFn(page);

        // Дедупликация: фильтруем items, которые уже есть в loadedIdsRef
        const uniqueItems = data.content.filter((item) => {
          const id = (item as any).id;
          if (loadedIdsRef.current.has(id)) return false;
          loadedIdsRef.current.add(id);
          return true;
        });

        const mappedData = uniqueItems.map(mapper);

        // Двойная защита: filter по id при добавлении
        setItems((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const newItems = mappedData.filter((m: any) => !existingIds.has(m.id));
          return [...prev, ...newItems];
        });

        setHasMore(!data.last);
      } catch (err) {
        setError('Failed to load data');
        console.error(err);
      } finally {
        isLoadingRef.current = false;
        setIsLoading(false);
      }
    };

    fetchData();
  }, [page, hasMore]);

  return { items, hasMore, isLoading, error, lastItemRef };
}