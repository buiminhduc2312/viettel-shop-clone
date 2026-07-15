export interface OrderItemRequest {
  productId: string;
  name: string;
  image?: string;
  price: number;
  /** @format int32 */
  quantity: number;
}

export interface CreateOrderRequest {
  products: OrderItemRequest[];
}

export interface OrderDocument {
  _id?: string;
  userId:
    | string
    | {
        _id?: string;
        email?: string;
        username?: string;
        first_name?: string;
        last_name?: string;
      };
  products: OrderItemRequest[];
  totalAmount: number;
  status: "pending" | "processing" | "shipping" | "completed" | "cancelled";
  createdAt?: string;
  updatedAt?: string;
}

export interface OrderResponse {
  success: boolean;
  message?: string;
  data: OrderDocument;
}

export interface OrderListResponse {
  success: boolean;
  message?: string;
  data: OrderDocument[];
}
