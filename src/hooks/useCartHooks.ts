import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "../contexts/AuthContext";
import { OApi } from "../services/apiClient";
import { getAccessToken } from "../utils/authSession";
import { PRODUCT_QUERY_KEY, PRODUCT_DETAIL_QUERY_KEY } from "./products/useProducts";

// Hook lấy giỏ hàng
export const useGetCart = () => {
  const { currentUser } = useAuth();
  const isAuthenticated = !!getAccessToken() && !!currentUser;

  return useQuery({
    queryKey: ["getCart"],
    queryFn: async () => {
      const response = await OApi.cart.getCart();
      return response || [];
    },
    // Chỉ gọi API nếu đã có token
    enabled: isAuthenticated,
  });
};

// Hook cập nhật giỏ hàng
export const useUpdateCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateCart"],
    mutationFn: async (data: any) => {
      const response = await OApi.cart.updateCart(data);
      return response;
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["getCart"] }),
        queryClient.invalidateQueries({ queryKey: [PRODUCT_QUERY_KEY] }),
        queryClient.invalidateQueries({ queryKey: [PRODUCT_DETAIL_QUERY_KEY] }),
      ]);
    },
  });
};

// Hook tạo đơn hàng
export const useCreateOrder = () => {
  const queryClient = useQueryClient(); 

  return useMutation({ 
    mutationKey: ["createOrder"],
    mutationFn: async (data: any) => {
      const response = await OApi.order.createOrder(data);
      return response;
    },
    onSuccess: async () => {
      await Promise.all([
        // Refresh every cached product list so stock badges and counts update across home, listing, and related products.
        queryClient.invalidateQueries({ queryKey: [PRODUCT_QUERY_KEY] }),
        // Refresh any open product detail pages because checkout is the only point where inventory should decrease.
        queryClient.invalidateQueries({ queryKey: [PRODUCT_DETAIL_QUERY_KEY] }),
      ]);
    },
  });
};
