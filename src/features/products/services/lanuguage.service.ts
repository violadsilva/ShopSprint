import type { Language } from '../../navigation/types/language.types';

export async function getLanguages(): Promise<Language[]> {
  const response = await fetch('/api/languages');

  if (!response.ok) {
    throw new Error('Unable to fetch languages.');
  }

  const data = (await response.json()) as Language[];

  return data;
}