import type { GeneralAuthResponse } from "../auth/types";
import type { WishlistListResponse, WishlistResponse } from "./types";
import { type HttpClient, type RequestParams } from "../httpClient";

export const createWishlistApi = <SecurityDataType>(http: HttpClient<SecurityDataType>) => ({
  addWishlist: (productId: string, params: RequestParams = {}) =>
    http.request<WishlistResponse, any>({
      path: `/wishlist/${productId}`,
      method: "POST",
      secure: true,
      format: "json",
      ...params,
    }),

  getWishlist: (params: RequestParams = {}) =>
    http.request<WishlistListResponse, any>({
      path: `/wishlist`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    }),

  removeWishlist: (productId: string, params: RequestParams = {}) =>
    http.request<GeneralAuthResponse, any>({
      path: `/wishlist/${productId}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    }),
});
