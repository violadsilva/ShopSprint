
import { useState } from 'react';

import ProductGrid from '@/features/products/components/ProductGrid/ProductGrid';
import useProducts from '@/features/products/components/hooks/useProducts';
import useDebounce from '@/features/products/components/hooks/useDebounce';

interface HomePageProps {
  searchQuery: string;
}

function HomePage({ searchQuery }: HomePageProps) {
  const [category, setCategory] = useState<string>('');
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { products, isLoading, error } = useProducts(
    category,
    debouncedSearchQuery,
  );
  return (
    <>
      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="fashion">Fashion</option>
        <option value="home">Home</option>
        <option value ="furniture">Furniture</option>
        <option value = "beauty">Beauty</option>
        <option value = "homes"></option>
        
      </select>

      <ProductGrid products={products} />
    </>
  );
}

export default HomePage;
