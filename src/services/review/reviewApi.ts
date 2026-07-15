import type { CreateReviewRequest, ReviewListResponse, ReviewResponse, UpdateReviewRequest } from "./types";
import { ContentType, type HttpClient, type RequestParams } from "../httpClient";

export const createReviewApi = <SecurityDataType>(http: HttpClient<SecurityDataType>) => ({
  createReview: (body: CreateReviewRequest, params: RequestParams = {}) =>
    http.request<ReviewResponse, any>({
      path: `/reviews`,
      method: "POST",
      body,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),

  updateReview: (id: string, body: UpdateReviewRequest, params: RequestParams = {}) =>
    http.request<ReviewResponse, any>({
      path: `/reviews/${id}`,
      method: "PUT",
      body,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),

  deleteReview: (id: string, params: RequestParams = {}) =>
    http.request<{ success: boolean; message?: string }, any>({
      path: `/reviews/${id}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    }),

  getProductReviews: (productId: string, params: RequestParams = {}) =>
    http.request<ReviewListResponse, any>({
      path: `/products/${productId}/reviews`,
      method: "GET",
      format: "json",
      ...params,
    }),
});
