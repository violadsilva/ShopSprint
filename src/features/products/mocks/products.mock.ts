import type {Product} from '../types/product.types';
export const mockProducts : Product[] = [
{
    id: 1,
    title : "Wireless Headphones",
    image : "/images/headphones.svg",
    price : 1499,
    rating : 4.5,
    category: 'electronics',
},
{
    id: 2,
    title : "Mechanical Keyword",
    image : "/images/gaming-keyboard.svg",
    price : 2499,
    rating : 4.2,
    category: 'electronics',
},
{
    id: 3,
    title : "Smart Watch",
    image : "/images/smartwatch.svg",
    price : 3499,
    rating : 4.6,
    category : 'fashion'
}
];
