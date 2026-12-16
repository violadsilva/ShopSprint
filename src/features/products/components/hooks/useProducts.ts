
import { useEffect, useState } from 'react';
import type { Product } from '@/features/products/types/product.types';
import { getProducts } from '../../services/product.services';

function useProducts(
  category?: string,
  searchQuery?: string,
) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function fetchProducts(): Promise<void> {
      try {
        setIsLoading(true);
        setError(null);

        const data = await getProducts(category, searchQuery);

        if (!ignore) {
          setProducts(data);
        }
      } catch (error: unknown) {
        if (!ignore) {
          setError(
            error instanceof Error
              ? error.message
              : 'Something went wrong',
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, [category, searchQuery]);

  return { products, isLoading, error };
}

export default useProducts;
