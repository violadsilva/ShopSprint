import type { CartItem } from '@/features/cart/types/cart.types';

export function calculateCartCount(items: CartItem[]): number {
  return items.reduce(
    (total, item) => total + item.quantity,
    0,
  );
}
//number of different products in the cart

export function calculateUniqueItemCount(items: CartItem[]): number {
  return items.length;
}

export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
}
