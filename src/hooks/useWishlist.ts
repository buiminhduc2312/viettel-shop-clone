import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "../contexts/AuthContext";
import { OApi } from "../services/apiClient";
import { getAccessToken } from "../utils/authSession";

export const WISHLIST_QUERY_KEY = "wishlist";

export const useWishlist = () => {
  const { currentUser } = useAuth();
  const isAuthenticated = !!getAccessToken() && !!currentUser;

  return useQuery({
    queryKey: [WISHLIST_QUERY_KEY],
    queryFn: async () => OApi.wishlist.getWishlist(),
    enabled: isAuthenticated,
  });
};

export const useAddWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["addWishlist"],
    mutationFn: async (productId: string) => OApi.wishlist.addWishlist(productId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [WISHLIST_QUERY_KEY] });
    },
  });
};

export const useRemoveWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["removeWishlist"],
    mutationFn: async (productId: string) => OApi.wishlist.removeWishlist(productId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [WISHLIST_QUERY_KEY] });
    },
  });
};
