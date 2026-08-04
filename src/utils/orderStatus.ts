export type OrderStatus = "pending" | "processing" | "shipping" | "completed" | "cancelled";

export const getOrderStatusLabel = (status: string) => {
  switch (status) {
    case "pending":
      return "Chờ xử lý";
    case "processing":
      return "Đang xử lý";
    case "shipping":
      return "Đang giao hàng";
    case "completed":
      return "Hoàn thành";
    case "cancelled":
      return "Đã hủy";
    default:
      return status;
  }
};
