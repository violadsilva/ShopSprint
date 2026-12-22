
import styles from './ProductGrid.module.css';
import ProductCard from '../ProductCard';

import Carousel from '@/components/ui/Carousel/Carousel'
import type { Product } from '@/features/products/types/product.types';

interface ProductGridProps {
  products?: Product[];
}

function ProductGrid({ products = [] }: ProductGridProps) {

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Today's Deals</h2>
      <Carousel>
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </Carousel>
    </section>
  );
}

export default ProductGrid;
