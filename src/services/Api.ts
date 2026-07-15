/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## LIGHTWEIGHT API COMPOSITION
 * ---------------------------------------------------------------
 */

export { ContentType, HttpClient } from "./httpClient";
export type {
  ApiConfig,
  FullRequestParams,
  QueryParamsType,
  RequestParams,
} from "./httpClient";

import { HttpClient } from "./httpClient";
import { createAuthApi } from "./auth/authApi";
import { createCartApi } from "./cart/cartApi";
import { createProductApi } from "./product/productApi";
import { createProfileApi } from "./profile/profileApi";
import { createOrderApi } from "./order/orderApi";
import { createWishlistApi } from "./wishlist/wishlistApi";
import { createReviewApi } from "./review/reviewApi";
import { createStatisticsApi } from "./statistics/statisticsApi";

export const createApi = <SecurityDataType>(http: HttpClient<SecurityDataType>) => {
  const profile = createProfileApi(http);

  return {
    http,
    auth: createAuthApi(http, profile),
    product: createProductApi(http),
    cart: createCartApi(http),
    profile,
    order: createOrderApi(http),
    wishlist: createWishlistApi(http),
    review: createReviewApi(http),
    statistics: createStatisticsApi(http),
  };
};

export type Api<SecurityDataType = unknown> = ReturnType<typeof createApi<SecurityDataType>>;

export const OApi = createApi(new HttpClient());
