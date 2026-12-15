import type { Product } from '../../../../../../types/product.types';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    product: Product;
}

function ProductCard({ product }: ProductCardProps) {
    return (
        <article className={styles.productCard}>
            <img
                src={product.image}
                className={styles.productImage}
                alt={product.title}
            />
            <h3 className={styles.productTitle}>{product.title}</h3>
            <p className={styles.productRating}>
  Rating: {product.rating} ⭐
</p>
<p className={styles.productPrice}>
  ₹{product.price}
</p>
{/* type="button" prevents accidental form submission. */}
<button
  type="button"
  className={styles.addToCartButton}
>
  Add to Cart
</button>

        </article>
    );
}
export default ProductCard;
