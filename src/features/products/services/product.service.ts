import type { Product } from '@/features/products/types/product.types';

export async function getProducts(
  category: string,
  searchQuery: string
): Promise<Product[]> {
  const params = new URLSearchParams();

  if (category !== 'all') {
    params.set('category', category);
  }

  if (searchQuery.trim()) {
    params.set('q', searchQuery.trim());
  }

  const query = params.toString();
  const response = await fetch(`/api/products${query ? `?${query}` : ''}`);

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Invalid products response');
  }

  return data as Product[];
}
