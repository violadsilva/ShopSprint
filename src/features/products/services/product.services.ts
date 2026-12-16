import type { Product } from '../types/product.types';
import { apiClient } from './apiClient';

export async function getProducts(
  category?: string,
  searchQuery?: string,
): Promise<Product[]> {
  const url = new URL('/api/products', window.location.origin);

  if (category) {
    url.searchParams.set('category', category);
  }
  if (searchQuery) {
    url.searchParams.set('q', searchQuery);
  }

  return apiClient<Product[]>(`${url.pathname}${url.search}`);
}
