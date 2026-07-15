import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { CreateReviewRequest } from "../services/review/types";
import { OApi } from "../services/apiClient";
import { getProductDetailQueryKey } from "./products/useProducts";
import { getProductReviewsQueryKey } from "./useProductReviews";

export const useCreateReview = (productId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createReview", productId],
    mutationFn: async (data: Omit<CreateReviewRequest, "productId">) =>
      OApi.review.createReview({ ...data, productId }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: getProductReviewsQueryKey(productId) }),
        queryClient.invalidateQueries({ queryKey: getProductDetailQueryKey(productId) }),
      ]);
    },
  });
};
