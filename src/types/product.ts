export interface Product {
  id: string | number;
  name: string;
  price: string | number;
  numericPrice?: number;
  numericOldPrice?: number;
  oldPrice?: string;
  image: string;
  discount?: string;
  promoText?: string;
  category: string;
  brand?: string;
  stock?: number;
  inStock?: boolean;
  status?: "available" | "unavailable";
  description?: string;
  sku?: string;
  rating?: number;
  averageRating?: number;
  totalReviews?: number;
  soldQuantity?: number;
  specifications?: string[];
  createdAt?: string;
}

export interface RawProduct {
  _id?: string;
  id?: string | number;
  name?: string;
  price?: number;
  originalPrice?: number;
  description?: string;
  image?: string;
  category?: string;
  brand?: string;
  stock?: number;
  status?: "available" | "unavailable";
  averageRating?: number;
  totalReviews?: number;
  createdAt?: string;
}

export interface ProductQueryParams {
  search?: string;
  category?: string;
  brand?: string;
  priceMin?: number;
  priceMax?: number;
  stock?: "in" | "out";
  page?: number;
  limit?: number;
  sort?: "newest" | "oldest" | "priceAsc" | "priceDesc" | "nameAsc" | "nameDesc";
}

export interface ProductWritePayload {
  name: string;
  price: number;
  originalPrice?: number;
  description?: string;
  image: string;
  category: string;
  brand: string;
  stock: number;
}

export interface ProductPaginationMeta {
  page: number;
  limit: number;
  totalPages: number;
  totalItems: number;
  hasNext: boolean;
  hasPrevious: boolean;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ProductListResult {
  items: Product[];
  pagination: ProductPaginationMeta;
}

export interface ProductFilterState {
  category: string;
  brand: string;
  priceRange: string;
  stock: "" | "in" | "out";
}

export interface ProductPriceRangeOption {
  value: string;
  label: string;
  min?: number;
  max?: number;
}
