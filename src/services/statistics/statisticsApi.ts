import type { RequestParams } from "../httpClient";
import type { HttpClient } from "../httpClient";
import type {
  StatisticsOverview,
  StatisticsResponse,
  TopRatedProductStatistic,
  TopWishlistProductStatistic,
} from "./types";

export const createStatisticsApi = <SecurityDataType>(http: HttpClient<SecurityDataType>) => ({
  getOverview: (params: RequestParams = {}) =>
    http.request<StatisticsResponse<StatisticsOverview>, any>({
      path: `/admin/statistics/overview`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    }),

  getTopRatedProducts: (params: RequestParams = {}) =>
    http.request<StatisticsResponse<TopRatedProductStatistic[]>, any>({
      path: `/admin/statistics/top-rated`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    }),

  getTopWishlistProducts: (params: RequestParams = {}) =>
    http.request<StatisticsResponse<TopWishlistProductStatistic[]>, any>({
      path: `/admin/statistics/top-wishlist`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    }),
});
