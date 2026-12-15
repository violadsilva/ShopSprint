import type { Product } from '@/features/products/types/product.types';
// mockProducts means:

// A collection of simulated product data.

// It is just a variable name. We could call it products, but mockProducts makes its purpose clearer.
// Product[]

// An array of Product objects

export const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Wireless Headphones',
    price: 1999,
    image: '/images/headphones.svg',
    rating: 4.5,
  },
  {
    id: 2,
    title: 'Mechanical Keyboard',
    price: 2499,
    image: '/images/keyboard.svg',
    rating: 4.3,
  },
  {
    id: 3,
    title: 'Smart Watch',
    price: 2999,
    image: '/images/smartwatch.svg',
    rating: 4.2,
  },
  {
    id: 4,
    title: 'Wireless Mouse',
    price: 899,
    image: '/images/mouse.svg',
    rating: 4.4,
  },
  {
    id: 5,
    title: 'Bluetooth Speaker',
    price: 1499,
    image: '/images/speaker.svg',
    rating: 4.3,
  },
  {
    id: 6,
    title: 'Laptop Backpack',
    price: 1299,
    image: '/images/backpack.svg',
    rating: 4.1,
  },
  {
    id: 7,
    title: 'USB-C Charger',
    price: 799,
    image: '/images/charger.svg',
    rating: 4.5,
  },
  {
    id: 8,
    title: 'Gaming Keyboard',
    price: 3499,
    image: '/images/gaming-keyboard.svg',
    rating: 4.6,
  },
];
