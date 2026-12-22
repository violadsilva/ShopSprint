import type { Product } from '../../types/product.types';
import styles from './ProductCard.module.css';
import Button from '@/components/ui/button/Button';
import { useCart } from '@/features/cart/context/CartContext';
type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  const fullStars = Math.round(product.rating);
  const emptyStars = 5 - fullStars;
  const stars = '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
  const {addItem} = useCart();

  return (
    <article className={styles.card}>
      <img className={styles.image} src={product.image} alt={product.title} />

      <h2 className={styles.title}>{product.title}</h2>

      <p className={styles.price}>₹{product.price}</p>

      <p className={styles.rating}>
        {stars} ({product.rating})
      </p>
    <Button onClick={() => addItem(product)}>
  Add to Cart
</Button>
    </article>
  );
}

export default ProductCard;