import type { CreateOrderRequest, OrderListResponse, OrderResponse } from "./types";
import { ContentType, type HttpClient, type RequestParams } from "../httpClient";
import type { OrderStatus } from "../../utils/orderStatus";

export const createOrderApi = <SecurityDataType>(http: HttpClient<SecurityDataType>) => ({
  createOrder: (body: CreateOrderRequest, params: RequestParams = {}) =>
    http.request<OrderResponse, any>({
      path: `/orders`,
      method: "POST",
      body,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),

  getOrders: (params: RequestParams = {}) =>
    http.request<OrderListResponse, any>({
      path: `/orders`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    }),

  getOrderById: (id: string, params: RequestParams = {}) =>
    http.request<OrderResponse, any>({
      path: `/orders/${id}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    }),

  getAllOrdersAdmin: (params: RequestParams & { query?: { status?: OrderStatus } } = {}) =>
    http.request<OrderListResponse, any>({
      path: `/orders/admin/all`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
      query: params.query,
    }),

  updateOrderStatus: (
    id: string,
    body: { status: "pending" | "processing" | "shipping" | "completed" | "cancelled" },
    params: RequestParams = {}
  ) =>
    http.request<OrderResponse, any>({
      path: `/orders/${id}/status`,
      method: "PATCH",
      body,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),
});

