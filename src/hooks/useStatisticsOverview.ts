import { useQuery } from "@tanstack/react-query";

import { useAuth } from "../contexts/AuthContext";
import { OApi } from "../services/apiClient";
import { getAccessToken } from "../utils/authSession";

export const useStatisticsOverview = () => {
  const { currentUser } = useAuth();
  const isAuthenticated = !!getAccessToken() && !!currentUser;

  return useQuery({
    queryKey: ["admin-statistics", "overview"],
    queryFn: async () => {
      const response = await OApi.statistics.getOverview();
      return response?.data ?? null;
    },
    enabled: isAuthenticated,
  });
};
