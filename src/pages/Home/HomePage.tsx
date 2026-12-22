import ProductGrid from '@/features/products/components/ProductCard/ProductGrid/ProductGrid';
import HeroCarousel from '@/features/home/components/HeroCarousel/HeroCarousel';
import styles from './HomePage.module.css';
import { useSearchParams } from 'react-router-dom';
import useProducts from '@/features/products/hooks/useProducts';
import CategoryGrid from '@/pages/Home/CategoryGrid/CategoryGrid';
function HomePage() {
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get('q') ?? '';
  const selectedCategory = searchParams.get('category') ?? 'all';

  const { products, isLoading, error , retry } = useProducts(
    selectedCategory,
    searchQuery
  );

  return (
    <div className={styles.homePage}>
      <HeroCarousel />
      <CategoryGrid />
      {isLoading && <p className={styles.status}>Loading products...</p>}

      {error && (
  <div className={styles.status} role="alert">
    <p>{error}</p>
    <button onClick={retry}>Retry</button>
  </div>
)}

      {!isLoading && !error && products.length === 0 && (
        <p className={styles.status}>No products found.</p>
      )}

      {!isLoading && !error && products.length > 0 && (
        <ProductGrid products={products} />
      )}
    </div>
  );
}

export default HomePage;

