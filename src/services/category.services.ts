import type { Category } from '../types/category.types';

// Promise<Category[]> describes the expected response type
export async function getCategories(): Promise<Category[]> {

    //fetch() sends the api request
  const response = await fetch('/api/categories');

  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
//response.json reads the response body
  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Invalid categories response');
  }

  return data as Category[];
}