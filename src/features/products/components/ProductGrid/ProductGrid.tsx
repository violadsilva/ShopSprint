import styles from './ProductGrid.module.css';
import ProductCard from '../hooks/services/types/ProductCard/ProductCard/ProductCard';
import type {Product} from '../../types/product.types'

interface ProductGridProps{
    products: Product[];
}

function ProductGrid({products}: ProductGridProps){
    return(
        <div className = {styles.productGrid}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    )
}
export default ProductGrid;
