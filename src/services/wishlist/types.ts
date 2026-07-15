import type { ProductDocument } from "../product/types";

export interface WishlistItem {
  _id?: string;
  userId: string;
  productId: ProductDocument;
  createdAt?: string;
}

export interface WishlistResponse {
  success: boolean;
  message?: string;
  data: WishlistItem;
}

export interface WishlistListResponse {
  success: boolean;
  message?: string;
  data: WishlistItem[];
}
