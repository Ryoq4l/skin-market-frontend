import apiClient from './axios';

export const buyListing = async (listingId: string, buyerId: string): Promise<void> => {
  await apiClient.post('/orders/buy', { listingId, buyerId });
};

export const buyMultiple = async (listingIds: string[]): Promise<void> => {
  await apiClient.post('/orders/buy-multiple', listingIds);
};

export const sellItem = async (userItemId: string, sellerId: string): Promise<void> => {
  await apiClient.post('/orders/sell', { userItemId, sellerId });
};

export interface DealHistoryItem {
  id: string;
  price: number;
  status: string;
  role: string;
  itemName?: string | null;
  itemImage?: string | null;
  itemRarity?: string | null;
  createdAt: string;
}

export const getDealHistory = async (): Promise<DealHistoryItem[]> => {
  const response = await apiClient.get<DealHistoryItem[]>('/orders/history');
  return response.data;
};
