import { useSearchParams } from 'react-router-dom';
import type { Category } from '@/types/category.types';
import styles from './CategoryCard.module.css';

type CategoryCardProps = {
  category: Category;
};

function CategoryCard({ category }: CategoryCardProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  function handleCategoryClick(): void {
    const params = new URLSearchParams(searchParams);

    params.set('category', category.category);

    setSearchParams(params);
  }

  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{category.title}</h2>

      <div className={styles.imageArea}>
        <img
          className={styles.image}
          src={category.image}
          alt={`${category.title} products`}
        />
      </div>

      <button
        type="button"
        className={styles.link}
        onClick={handleCategoryClick}
      >
        Explore more
      </button>
    </article>
  );
}

export default CategoryCard;