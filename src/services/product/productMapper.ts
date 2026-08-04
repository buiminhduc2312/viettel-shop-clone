import type { Product, RawProduct } from "../../types/product";
import { getCategoryLabel } from "../../utils/categoryLabel";

const inferCategory = (item: RawProduct) => {
  const category = item.category?.toLowerCase();
  const nameLower = (item.name || "").toLowerCase();

  if (category === "dien-thoai") return "dien-thoai";
  if (category === "laptop") return "laptop";
  if (category === "may-tinh-bang") return "may-tinh-bang";
  if (category === "dong-ho-thong-minh") return "dong-ho-thong-minh";
  if (category === "phu-kien") return "phu-kien";

  if (nameLower.includes("watch")) return "dong-ho-thong-minh";
  if (nameLower.includes("pad") || nameLower.includes("tab")) return "may-tinh-bang";
  if (
    nameLower.includes("macbook") ||
    nameLower.includes("thinkbook") ||
    nameLower.includes("laptop")
  )
    return "laptop";

  if (
    nameLower.includes("headphone") ||
    nameLower.includes("earbud") ||
    nameLower.includes("webcam") ||
    nameLower.includes("hub") ||
    nameLower.includes("charger") ||
    nameLower.includes("speaker") ||
    nameLower.includes("mouse") ||
    nameLower.includes("keyboard")
  ) {
    return "phu-kien";
  }

  return "dien-thoai";
};

export const normalizeProduct = (item: RawProduct): Product => {
  const normalizedBrand = item.brand?.toLowerCase();
  const stock = item.stock ?? 0;
  const numericPrice = item.price ?? 0;
  const numericOldPrice = item.originalPrice ?? 0;
  const sku = String(item._id || item.id || "");
  const averageRating = item.averageRating ?? 0;
  const soldQuantity = 20 + (numericPrice % 180);
  const category = inferCategory(item);
  const status = item.status ?? (stock > 0 ? "available" : "unavailable");

  return {
    id: sku,
    name: item.name || "Sản phẩm chưa có tên",
    price: item.price ? `${item.price.toLocaleString("vi-VN")} ₫` : "Liên hệ",
    numericPrice,
    oldPrice: item.originalPrice ? `${item.originalPrice.toLocaleString("vi-VN")} ₫` : "",
    numericOldPrice,
    image: item.image || "",
    discount: "Mới",
    promoText: item.description || "",
    category,
    brand: normalizedBrand,
    stock,
    inStock: stock > 0,
    status,
    description: item.description || "",
    sku,
    rating: averageRating,
    averageRating,
    totalReviews: item.totalReviews ?? 0,
    soldQuantity,
    createdAt: item.createdAt,
    specifications: [
      `Thương hiệu: ${item.brand || "Đang cập nhật"}`,
      `Danh mục: ${getCategoryLabel(category)}`,
      `Tồn kho: ${stock}`,
      `Trạng thái: ${stock > 0 ? "Còn hàng" : "Hết hàng"}`,
    ],
  };
};
