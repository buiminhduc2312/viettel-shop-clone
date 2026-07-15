import { useQuery } from "@tanstack/react-query";

import { OApi } from "../services/apiClient";

export const PRODUCT_REVIEWS_QUERY_KEY = "productReviews";

export const getProductReviewsQueryKey = (productId: string) => [PRODUCT_REVIEWS_QUERY_KEY, productId] as const;

export const useProductReviews = (productId: string) => {
  return useQuery({
    queryKey: getProductReviewsQueryKey(productId),
    queryFn: async () => OApi.review.getProductReviews(productId),
    enabled: Boolean(productId),
  });
};
