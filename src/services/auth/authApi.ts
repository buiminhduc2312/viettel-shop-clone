import type {
  ForgotPasswordRequest,
  GeneralAuthResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ResetPasswordRequest,
} from "./types";
import { ContentType, type HttpClient, type RequestParams } from "../httpClient";
import type { createProfileApi } from "../profile/profileApi";

export const createAuthApi = <SecurityDataType>(
  http: HttpClient<SecurityDataType>,
  profileApi: ReturnType<typeof createProfileApi<SecurityDataType>>
) => ({
  login: (body: LoginRequest, params: RequestParams = {}) =>
    http.request<LoginResponse, any>({
      // Gửi yêu cầu đăng nhập qua endpoint auth chuẩn; backend vẫn hỗ trợ URL cũ.
      path: `/auth/login`,
      method: "POST",
      body,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),

  register: (body: RegisterRequest, params: RequestParams = {}) =>
    http.request<GeneralAuthResponse, any>({
      // Gửi yêu cầu đăng ký qua endpoint auth chuẩn.
      path: `/auth/register`,
      method: "POST",
      body,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),

  logout: (params: RequestParams = {}) =>
    http.request<GeneralAuthResponse, any>({
      path: `/users/logout`,
      method: "POST",
      secure: true,
      format: "json",
      ...params,
    }),

  forgotPassword: (body: ForgotPasswordRequest, params: RequestParams = {}) =>
    http.request<GeneralAuthResponse, any>({
      path: `/auth/forgot-password`,
      method: "POST",
      body,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),

  resetPassword: (body: ResetPasswordRequest, params: RequestParams = {}) =>
    http.request<GeneralAuthResponse, any>({
      path: `/auth/reset-password`,
      method: "POST",
      body,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),

  ...profileApi,
});

