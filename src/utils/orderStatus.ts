export type OrderStatus = "pending" | "processing" | "shipping" | "completed" | "cancelled";

export const getOrderStatusLabel = (status: string) => {
  switch (status) {
    case "pending":
      return "Pending";
    case "processing":
      return "Processing";
    case "shipping":
      return "Shipping";
    case "completed":
      return "Completed";
    case "cancelled":
      return "Cancelled";
    default:
      return status;
  }
};
