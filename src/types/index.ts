export type { Product } from "./product";

// Khuôn mẫu cho một món hàng nằm trong giỏ
import type { Product } from "./product";

export interface CartItem {
  product: Product;
  quantity: number;
}

// Khuôn mẫu cho thông tin người dùng
export interface User {
  id?: string;
  name: string;
  email: string;
  username?: string;
  role?: string;
}
