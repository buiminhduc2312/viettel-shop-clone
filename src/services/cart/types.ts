import type { Product } from "../product/types";

export interface CartItem {
  product: Product;
  /** @format int32 */
  quantity: number;
}

export interface CartResponse {
  success: boolean;
  cart: CartItem[];
}

export interface UpdateCartRequest {
  cartItems: CartItem[];
}
