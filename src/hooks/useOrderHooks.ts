import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "../contexts/AuthContext";
import { OApi } from "../services/apiClient";
import { getAccessToken } from "../utils/authSession";
import type { OrderStatus } from "../utils/orderStatus";

export const ORDER_QUERY_KEYS = {
  all: ["orders"] as const,
  adminAll: ["admin-orders"] as const,
  admin: (status?: OrderStatus) => ["admin-orders", status] as const,
  detail: (id: string) => ["orders", id] as const,
};

export const useOrders = () => {
  const { currentUser } = useAuth();
  const isAuthenticated = !!getAccessToken() && !!currentUser;

  return useQuery({
    queryKey: ORDER_QUERY_KEYS.all,
    queryFn: async () => {
      const response = await OApi.order.getOrders();
      return Array.isArray(response?.data) ? response.data : [];
    },
    enabled: isAuthenticated,
  });
};

export const useOrderDetail = (id: string) => {
  const { currentUser } = useAuth();
  const isAuthenticated = !!getAccessToken() && !!currentUser;

  return useQuery({
    queryKey: ORDER_QUERY_KEYS.detail(id),
    queryFn: async () => {
      const response = await OApi.order.getOrderById(id);
      return response?.data ?? null;
    },
    enabled: isAuthenticated && !!id,
  });
};

export const useAdminOrders = (status?: OrderStatus) => {
  const { currentUser } = useAuth();
  const isAuthenticated = !!getAccessToken() && !!currentUser;

  return useQuery({
    queryKey: ORDER_QUERY_KEYS.admin(status),
    queryFn: async () => {
      const response = await OApi.order.getAllOrdersAdmin(
        status ? { query: { status } } : undefined
      );
      return Array.isArray(response?.data) ? response.data : [];
    },
    enabled: isAuthenticated,
  });
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-order-status"],
    mutationFn: async ({ id, status }: { id: string; status: OrderStatus }) => {
      const response = await OApi.order.updateOrderStatus(id, { status });
      return response?.data ?? null;
    },
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ORDER_QUERY_KEYS.adminAll }),
        queryClient.invalidateQueries({ queryKey: ORDER_QUERY_KEYS.all }),
        queryClient.invalidateQueries({ queryKey: ORDER_QUERY_KEYS.detail(variables.id) }),
      ]);
    },
  });
};
