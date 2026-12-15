import ProductGrid from '@/features/products/components/ProductGrid/ProductGrid';
import type { Product } from '@/features/products/types/product.types';

import { mockProducts } from '@/mocks/products.mock';

function HomePage() {
    const products: Product[] = mockProducts;

    return <ProductGrid products={products} />;
}

export default HomePage;