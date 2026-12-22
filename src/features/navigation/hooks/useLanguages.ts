import { useEffect, useState } from 'react';
import { getLanguages } from '../../products/services/lanuguage.service';
import type { Language } from '../types/language.types';


function useLanguages() {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLanguages(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const languages = await getLanguages();
        setLanguages(languages);
      } catch (error: unknown) {
        setError(
          error instanceof Error
            ? error.message
            : 'Failed to fetch languages',
        );
      } finally {
        setIsLoading(false);
      }
    }

    void fetchLanguages();
  }, []);

  return { languages, isLoading, error };
}

export default useLanguages;
