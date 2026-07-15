import { useQuery } from "@tanstack/react-query";

import { useAuth } from "../contexts/AuthContext";
import { OApi } from "../services/apiClient";
import { getAccessToken } from "../utils/authSession";

export const useTopRatedProducts = () => {
  const { currentUser } = useAuth();
  const isAuthenticated = !!getAccessToken() && !!currentUser;

  return useQuery({
    queryKey: ["admin-statistics", "top-rated"],
    queryFn: async () => {
      const response = await OApi.statistics.getTopRatedProducts();
      return Array.isArray(response?.data) ? response.data : [];
    },
    enabled: isAuthenticated,
  });
};
