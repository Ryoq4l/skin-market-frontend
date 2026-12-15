import apiClient from './axios';
import type { BackendListing } from '../types/listing';

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  last: boolean;
}

export interface CatalogFilters {
  search?: string;
  weapon?: string;
  rarity?: string;
  minPrice?: number;
  maxPrice?: number;
  minFloat?: number;
  maxFloat?: number;
  sort?: string;
}

export const getCatalogPage = async (
  page: number,
  size: number,
  filters: CatalogFilters = {}
): Promise<PageResponse<BackendListing>> => {
  const params: Record<string, string | number> = { page, size };
  if (filters.search) params.search = filters.search;
  if (filters.weapon) params.weapon = filters.weapon;
  if (filters.rarity) params.rarity = filters.rarity;
  if (filters.minPrice != null) params.minPrice = filters.minPrice;
  if (filters.maxPrice != null) params.maxPrice = filters.maxPrice;
  if (filters.minFloat != null) params.minFloat = filters.minFloat;
  if (filters.maxFloat != null) params.maxFloat = filters.maxFloat;
  if (filters.sort) params.sort = filters.sort;

  const response = await apiClient.get<PageResponse<BackendListing>>('/items', { params });
  return response.data;
};

export const getListingById = async (id: string): Promise<BackendListing> => {
  const response = await apiClient.get<BackendListing>(`/items/${id}`);
  return response.data;
};
