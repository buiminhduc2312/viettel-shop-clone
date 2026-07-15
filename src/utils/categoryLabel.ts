export const CATEGORY_LABELS: Record<string, string> = {
  "dien-thoai": "Điện thoại",
  laptop: "Laptop",
  "may-tinh-bang": "Máy tính bảng",
  "dong-ho-thong-minh": "Đồng hồ thông minh",
  "phu-kien": "Phụ kiện",
};

export const getCategoryLabel = (category?: string) => {
  if (!category) {
    return "Điện thoại";
  }

  return CATEGORY_LABELS[category] || category;
};
