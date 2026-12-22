
import type { Product } from '@/features/products/types/product.types';

// Represents a product added to the cart.
export type CartItem = Product & {
  quantity: number;
};

//Actions the customer can do with the cart
// payload carries the data that an action needs to perform its task.

export type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: number }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'CLEAR_CART' };
  
//each cart to remember its quantity
export interface CartState {
  items: CartItem[];
}
