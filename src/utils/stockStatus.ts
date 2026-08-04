export type StockLevel = "in-stock" | "low-stock" | "out-of-stock";

export const getStockLevel = (stock = 0): StockLevel => {
  if (stock <= 0) {
    return "out-of-stock";
  }

  if (stock <= 10) {
    return "low-stock";
  }

  return "in-stock";
};

export const getStockLabel = (stock = 0) => {
  switch (getStockLevel(stock)) {
    case "out-of-stock":
      return "Hết hàng";
    case "low-stock":
      return "Sắp hết hàng";
    case "in-stock":
    default:
      return "Còn hàng";
  }
};
