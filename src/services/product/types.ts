export interface Product {
  id: string | number;
  name: string;
  price: string | number;
  oldPrice?: string;
  image: string;
  discount?: string;
  promoText?: string;
  category: string;
}

export interface ProductDocument {
  _id?: string;
  id?: string | number;
  name: string;
  price: number;
  originalPrice?: number;
  description?: string;
  image: string;
  category?: string;
  brand?: string;
  /** @format int32 */
  stock?: number;
  status?: "available" | "unavailable";
  averageRating?: number;
  totalReviews?: number;
}

export interface ProductListResponse {
  success: boolean;
  message?: string;
  data: ProductDocument[];
}

export interface ProductWriteRequest {
  name: string;
  price: number;
  originalPrice?: number;
  description?: string;
  image: string;
  category: string;
  brand: string;
  /** @format int32 */
  stock?: number;
}
