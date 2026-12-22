import useCategories from '@/pages/Home/Hooks/useCategories';
import CategoryCard from '../CategoryCard/CategoryCard';
import styles from './CategoryGrid.module.css';

function CategoryGrid() {
  const { categories, isLoading, error, retry } = useCategories();

  return (
    <section className={styles.section} aria-label="Shopping categories">
      {isLoading && <p>Loading categories...</p>}

      {error && (
        <div role="alert">
          <p>{error}</p>
          <button type="button" onClick={retry}>
            Retry
          </button>
        </div>
      )}

      {!isLoading && !error && categories.length === 0 && (
        <p>No categories available.</p>
      )}

      {!isLoading && !error && categories.length > 0 && (
        <div className={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CategoryGrid;