import { useState, useEffect, useCallback, useMemo } from 'react';
import Card from '../components/Card';
import { mapInventoryItemToCardProps } from '../map/InventoryMapper';
import { getMyInventory } from '../api/inventory';
import { sellItem } from '../api/orders';
import { getErrorMessage } from '../api/errors';
import { useAuth } from '../hooks/useAuth';
import type { ListingCardProps } from '../types/listing';

type SortMode = 'default' | 'price-desc' | 'price-asc';

export default function InventoryPage() {
  const { user, refreshBalance } = useAuth();
  const [items, setItems] = useState<ListingCardProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<SortMode>('default');
  const [selling, setSelling] = useState(false);
  const [sellError, setSellError] = useState<string | null>(null);

  const loadInventory = useCallback(async () => {
    try {
      const data = await getMyInventory();

      const mappedData = data.map(mapInventoryItemToCardProps);
      setItems(mappedData);
      setSelected((prev) => {
        const ids = new Set(mappedData.map((i) => i.id));
        const next = new Set<string>();
        prev.forEach((id) => {
          if (ids.has(id)) next.add(id);
        });
        return next;
      });
    } catch (err: any) {
      if (err?.response?.status === 401 || err?.response?.status === 403) {
        setError('Unauthorized. Please sign in via Steam.');
      } else {
        setError(getErrorMessage(err, 'Failed to load inventory'));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInventory();
  }, [loadInventory]);

  const sortedItems = useMemo(() => {
    const arr = [...items];
    if (sort === 'price-desc') arr.sort((a, b) => b.price - a.price);
    else if (sort === 'price-asc') arr.sort((a, b) => a.price - b.price);
    return arr;
  }, [items, sort]);

  const selectedItems = useMemo(
    () => items.filter((i) => selected.has(i.id)),
    [items, selected]
  );
  const selectedTotal = selectedItems.reduce((sum, i) => sum + i.price, 0);

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAll = () => setSelected(new Set(items.map((i) => i.id)));
  const clearSelection = () => setSelected(new Set());

  const handleSell = async () => {
    if (!user || selectedItems.length === 0) return;
    setSelling(true);
    setSellError(null);
    try {
      for (const item of selectedItems) {
        await sellItem(item.id, user.id);
      }
      await refreshBalance();
      await loadInventory();
    } catch (err: any) {
      setSellError(getErrorMessage(err, 'Failed to sell item'));
      await refreshBalance();
      await loadInventory();
    } finally {
      setSelling(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1800px] mx-auto px-6 py-8">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.04em] text-white mb-6">My Inventory</h1>
        <div className="text-center py-20">
          <div className="inline-block w-8 h-8 border-4 border-[#4E4E50] border-t-[#C3073F] rounded-full animate-spin"></div>
          <p className="text-[#8C8C92] mt-2">Loading inventory...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[1800px] mx-auto px-6 py-8">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.04em] text-white mb-6">My Inventory</h1>
        <div className="text-red-400 text-center py-20">{error}</div>
      </div>
    );
  }

  return (
    <div className="max-w-[1800px] mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.04em] text-white">My Inventory</h1>
        <span className="text-[10px] uppercase tracking-[0.14em] text-[#8C8C92]">{items.length} items</span>
      </div>

      {items.length === 0 ? (
        <div className="text-[#8C8C92] text-center py-20">
          Inventory is empty. Buy skins in the catalog.
        </div>
      ) : (
        <div className="flex gap-6 items-start">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-4">
              <button
                type="button"
                onClick={selectAll}
                className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F0F0F2] hover:text-white bg-[#2A2A2E] hover:bg-[#4E4E50] rounded px-3 py-1.5 transition-colors cursor-pointer"
              >
                Select All
              </button>
              <button
                type="button"
                onClick={clearSelection}
                disabled={selected.size === 0}
                className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F0F0F2] hover:text-white bg-[#2A2A2E] hover:bg-[#4E4E50] disabled:opacity-40 disabled:cursor-default rounded px-3 py-1.5 transition-colors cursor-pointer"
              >
                Clear Selection
              </button>

              <div className="ml-auto flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.12em] text-[#8C8C92]">Sort:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortMode)}
                  className="bg-[#2A2A2E] border border-[#4E4E50] rounded px-2 py-1.5 text-xs text-white outline-none focus:border-[#C3073F]"
                >
                  <option value="default">Default</option>
                  <option value="price-desc">Price ↓</option>
                  <option value="price-asc">Price ↑</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {sortedItems.map((item) => (
                <Card
                  key={item.id}
                  {...item}
                  clickable={false}
                  priceLabel="Buyout"
                  onClick={() => toggleSelect(item.id)}
                  selected={selected.has(item.id)}
                />
              ))}
            </div>
          </div>

          <aside className="w-60 shrink-0 bg-[#212125] border border-[#4E4E50]/40 rounded-xl p-4 sticky top-[76px]">
            <h2 className="text-white font-semibold text-sm uppercase tracking-[0.12em] mb-3">Sell</h2>

            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-[10px] uppercase tracking-[0.12em] text-[#8C8C92]">Selected</span>
              <span className="text-white font-semibold tabular-nums">
                {selectedItems.length} {selectedItems.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="text-[10px] uppercase tracking-[0.12em] text-[#8C8C92]">Buyout total</span>
              <span className="font-display text-lg font-semibold tabular-nums text-white">
                {selectedTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })} $
              </span>
            </div>

            {sellError && <div className="text-xs text-red-400 mb-2">{sellError}</div>}

            <button
              type="button"
              disabled={selling || selectedItems.length === 0}
              onClick={handleSell}
              className="w-full bg-gradient-to-r from-[#5A1C2E] via-[#621E33] to-[#6B2138] hover:brightness-105 disabled:opacity-50 text-white font-display text-sm font-semibold uppercase tracking-[0.08em] rounded px-3 py-2 transition-colors cursor-pointer"
            >
              {selling
                ? 'Selling...'
                : selectedItems.length > 0
                  ? `Sell Selected (${selectedItems.length})`
                  : 'Sell Selected'}
            </button>

            <p className="text-[11px] text-[#74747A] mt-3">
              Click a card to select an item for sale.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
