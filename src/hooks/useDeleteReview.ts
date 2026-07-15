import { useMutation, useQueryClient } from "@tanstack/react-query";

import { OApi } from "../services/apiClient";
import { getProductDetailQueryKey } from "./products/useProducts";
import { getProductReviewsQueryKey } from "./useProductReviews";

export const useDeleteReview = (productId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteReview", productId],
    mutationFn: async (id: string) => OApi.review.deleteReview(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: getProductReviewsQueryKey(productId) }),
        queryClient.invalidateQueries({ queryKey: getProductDetailQueryKey(productId) }),
      ]);
    },
  });
};
