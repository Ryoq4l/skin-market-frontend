import type { ListingCardProps } from '../types/listing';

interface InventoryItemDto {
  id: string;
  skinName: string;
  imageUrl: string;
  rarity: string;
  weapon: string;
  buyoutPrice: number;
}

export function mapInventoryItemToCardProps(item: InventoryItemDto): ListingCardProps {
  return {
    id: item.id,
    title: item.skinName,
    image: item.imageUrl,
    rarity: item.rarity,
    weapon: item.weapon,
    price: item.buyoutPrice,
  };
}