import { useMutation, useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useAuth } from "../contexts/AuthContext";
import type { GetMeResponse, LoginRequest, RegisterRequest } from "../services/auth/types";
import { OApi } from "../services/apiClient";
import { getAccessToken } from "../utils/authSession";

// 1. Hook Đăng nhập
export const useLogin = () => {
  return useMutation({
    mutationKey: ["loginPost"],
    // lấy thẳng kết quả từ Interceptor
    mutationFn: async (data: LoginRequest) => OApi.auth.login(data),
  });
};

// 2. Hook Đăng ký
export const useRegister = () => {
  return useMutation({
    mutationKey: ["registerPost"],
    // Đã xóa .then((res) => res.data)
    mutationFn: async (data: RegisterRequest) => OApi.auth.register(data),
  });
};

// 3. Hook Lấy thông tin user
export const useGetMe = (): UseQueryResult<GetMeResponse> => {
  const { currentUser } = useAuth();
  const isAuthenticated = !!getAccessToken() && !!currentUser;

  return useQuery({
    queryKey: ["getMe"],
    // Đã xóa .then((res) => res.data)
    queryFn: async () => OApi.auth.getMe(),
    // Chỉ tự động chạy lấy thông tin user nếu trong localStorage có token
    enabled: isAuthenticated,
    retry: false, // Thất bại (hết hạn token) không thử lại
  });
};
// 4. Hook Quên mật khẩu (Gửi email)
export const useForgotPassword = () => {  // react
  return useMutation({
    mutationKey: ["forgotPasswordPost"],

    mutationFn: async (data: { email: string }) => OApi.auth.forgotPassword(data),
  });
};

// 5. Hook Đặt lại mật khẩu
export const useResetPassword = () => {
  return useMutation({
    mutationKey: ["resetPasswordPost"],
    // Gọi qua OApi chuẩn kiến trúc
    mutationFn: async (data: { otp: string; newPassword: string; resetToken: string }) =>
      OApi.auth.resetPassword(data),
  });
};
