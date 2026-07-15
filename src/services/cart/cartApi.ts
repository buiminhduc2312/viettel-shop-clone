import type { CartResponse, UpdateCartRequest } from "./types";
import { ContentType, type HttpClient, type RequestParams } from "../httpClient";

export const createCartApi = <SecurityDataType>(http: HttpClient<SecurityDataType>) => ({
  getCart: (params: RequestParams = {}) =>
    http.request<CartResponse, any>({
      path: `/users/cart`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    }),

  updateCart: (body: UpdateCartRequest, params: RequestParams = {}) =>
    http.request<CartResponse, any>({
      path: `/users/cart`,
      method: "PUT",
      body,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),
});

