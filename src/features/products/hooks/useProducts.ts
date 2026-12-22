import { useEffect, useState } from 'react';
import type { Product } from '@/features/products/types/product.types';
import { getProducts } from '@/features/products/services/product.service';

export function useProducts(category: string, searchQuery: string) {
  const [retryCount, setRetryCount] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  function retry(): void{
    setRetryCount((previousCount)=> previousCount +1);
  }

  useEffect(() => {
    //in order to prevent older requests from updating the state
    let isActive = true;
    async function fetchProducts(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getProducts(category, searchQuery);
        if (isActive) {
          setProducts(data);
        }
      } catch (error: unknown) {
        if (isActive) {
          setError(error instanceof Error ? error.message : 'Failed to load products');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isActive = false;
    };
  }, [category, searchQuery, retryCount]);

  return { products, isLoading, error, retry };
}

export default useProducts;