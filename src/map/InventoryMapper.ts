import type { ListingCardProps } from '../types/listing';
import type { InventoryItemDto } from '../api/inventory';

export function mapInventoryItemToCardProps(item: InventoryItemDto): ListingCardProps {
  return {
    id: item.userItemId,
    title: item.name,
    image: item.imageUrl,
    rarity: item.rarity,
    price: item.buyoutPrice,
  };
}
