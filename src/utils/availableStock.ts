import type { CartItem, Product } from "../types";

export const getQuantityInCart = (productId: string | number, cartItems: CartItem[]) => {
  return cartItems.reduce((total, item) => {
    if (String(item.product.id) !== String(productId)) {
      return total;
    }

    return total + item.quantity;
  }, 0);
};

export const getAvailableStock = (product: Product) => {
  return Math.max(product.stock ?? 0, 0);
};
