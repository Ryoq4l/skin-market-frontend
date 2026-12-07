import { useState, useEffect } from 'react';
import Card from '../components/Card';
import { mapInventoryItemToCardProps } from '../map/InventoryMapper';
import type { ListingCardProps } from '../types/listing';

// Type matching the backend InventoryItemDto
interface InventoryItemDto {
  id: string;
  skinName: string;
  imageUrl: string;
  rarity: string;
  weapon: string;
  buyoutPrice: number;
}

export default function InventoryPage() {
  const [items, setItems] = useState<ListingCardProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        // Real endpoint
        const response = await fetch('/api/v1/inventory/my', {
          credentials: 'include', // CRITICAL: sends the JWT cookie
        });

        if (!response.ok) {
          if (response.status === 401 || response.status === 403) {
            throw new Error('Unauthorized. Please sign in via Steam.');
          }
          throw new Error(`HTTP ERROR!: ${response.status}`);
        }

        const data: InventoryItemDto[] = await response.json();
        
        // Map backend DTO to frontend UI props
        const mappedData = data.map(mapInventoryItemToCardProps);
        setItems(mappedData);
      } catch (err: any) {
        setError(err.message || 'Failed to load inventory');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, []);

  const handleSell = (id: string) => {
    // TODO: POST /api/v1/inventory/{id}/sell
    console.log('List for sale:', id);
    alert(`Item ${id} will be listed for sale (backend endpoint pending)`);
  };

  if (loading) {
    return (
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-6">My Inventory</h1>
        <div className="text-center py-20">
          <div className="inline-block w-8 h-8 border-4 border-zinc-700 border-t-orange-500 rounded-full animate-spin"></div>
          <p className="text-zinc-500 mt-2">Loading inventory...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-6">My Inventory</h1>
        <div className="text-red-400 text-center py-20">{error}</div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">My Inventory</h1>
        <span className="text-zinc-500 text-sm">{items.length} items</span>
      </div>

      {items.length === 0 ? (
        <div className="text-zinc-500 text-center py-20">
          Inventory is empty. Buy skins in the catalog.
        </div>
      ) : (
        <div className="grid grid-cols-5 gap-4">
          {items.map((item) => (
            <div key={item.id} className="relative group">
              <Card {...item} />
              <button
                onClick={() => handleSell(item.id)}
                className="absolute top-2 right-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10"
              >
                Sell
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}