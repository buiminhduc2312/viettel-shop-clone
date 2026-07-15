import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { UpdateReviewRequest } from "../services/review/types";
import { OApi } from "../services/apiClient";
import { getProductDetailQueryKey } from "./products/useProducts";
import { getProductReviewsQueryKey } from "./useProductReviews";

export const useUpdateReview = (productId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateReview", productId],
    mutationFn: async ({ id, data }: { id: string; data: UpdateReviewRequest }) => OApi.review.updateReview(id, data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: getProductReviewsQueryKey(productId) }),
        queryClient.invalidateQueries({ queryKey: getProductDetailQueryKey(productId) }),
      ]);
    },
  });
};
