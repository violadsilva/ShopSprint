import type { ProductCategory } from '@/features/products/types/product.types';

export type Category = {
  id: string;
  title: string;
  image: string;
  category: ProductCategory;
};