import type { ProductPriceRangeOption } from "../types/product";

export const DEFAULT_PRODUCT_PAGE = 1;
export const DEFAULT_PRODUCT_LIMIT = 12;
export const PRODUCT_SEARCH_DEBOUNCE_MS = 400;

export const PRODUCT_CATEGORIES = [
  { value: "", label: "Tất cả danh mục" },
  { value: "dien-thoai", label: "Điện thoại" },
  { value: "laptop", label: "Laptop" },
  { value: "may-tinh-bang", label: "Máy tính bảng" },
  { value: "dong-ho-thong-minh", label: "Đồng hồ thông minh" },
  { value: "phu-kien", label: "Phụ kiện" },
] as const;

export const PRODUCT_BRANDS = [
  { value: "", label: "Tất cả thương hiệu" },
  { value: "apple", label: "Apple" },
  { value: "samsung", label: "Samsung" },
  { value: "xiaomi", label: "Xiaomi" },
  { value: "oppo", label: "Oppo" },
  { value: "vivo", label: "Vivo" },
  { value: "asus", label: "Asus" },
  { value: "dell", label: "Dell" },
  { value: "hp", label: "HP" },
  { value: "lenovo", label: "Lenovo" },
  { value: "acer", label: "Acer" },
  { value: "huawei", label: "Huawei" },
  { value: "logitech", label: "Logitech" },
  { value: "jbl", label: "JBL" },
  { value: "sony", label: "Sony" },
  { value: "anker", label: "Anker" },
] as const;

export const PRODUCT_STOCK_OPTIONS = [
  { value: "", label: "Tất cả trạng thái" },
  { value: "in", label: "Còn hàng" },
  { value: "out", label: "Hết hàng" },
] as const;

export const PRODUCT_PRICE_RANGES: ProductPriceRangeOption[] = [
  { value: "", label: "Tất cả mức giá" },
  { value: "under-10m", label: "Dưới 10 triệu", max: 10_000_000 },
  { value: "10m-20m", label: "Từ 10 đến 20 triệu", min: 10_000_000, max: 20_000_000 },
  { value: "20m-30m", label: "Từ 20 đến 30 triệu", min: 20_000_000, max: 30_000_000 },
  { value: "above-30m", label: "Trên 30 triệu", min: 30_000_000 },
];
