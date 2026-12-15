import apiClient from './axios';

export interface InventoryItemDto {
  userItemId: string;
  name: string;
  imageUrl: string;
  rarity: string;
  buyoutPrice: number;
}

export const getMyInventory = async (): Promise<InventoryItemDto[]> => {
  const response = await apiClient.get<InventoryItemDto[]>('/inventory/my');
  return response.data;
};
