import { useQuery } from "@tanstack/react-query";
import { OApi } from "../services/apiClient";
import { useAuth } from "../contexts/AuthContext";
import type { AuthenticatedUser } from "../types/authenticatedUser";
import { getAccessToken } from "../utils/authSession";
import { normalizeUser } from "../utils/userNormalizer";

// Hook để lấy thông tin user hiện tại từ API
export const useProfile = () => {
  const { currentUser, saveUserToContext } = useAuth();
  const isAuthenticated = !!getAccessToken() && !!currentUser;

  return useQuery<AuthenticatedUser>({
    queryKey: ["userProfile"], // key để lưu trữ dữ liệu user trong cache của react-query
    queryFn: async () => {
      const normalizedUser = normalizeUser(await OApi.auth.getMe());
      saveUserToContext(normalizedUser);

      return normalizedUser;
    }, // gọi API lấy thông tin user, chuẩn hóa dữ liệu và đồng bộ AuthContext
    enabled: isAuthenticated, // chỉ gọi API khi có accessToken trong localStorage
  });
};
