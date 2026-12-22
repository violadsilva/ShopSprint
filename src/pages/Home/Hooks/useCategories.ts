import { useEffect, useState } from 'react';
import type { Category } from '@/types/category.types';
import { getCategories } from '@/services/category.services';

function useCategories() {
  const [retryCount, setRetryCount] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  function retry(): void {
    setRetryCount((count) => count + 1);
  }

  useEffect(() => {
    async function fetchCategories(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError('Something went wrong while fetching categories.');
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchCategories();
  }, [retryCount]);

  return {
    categories,
    isLoading,
    error,
    retry,
  };
}

export default useCategories;