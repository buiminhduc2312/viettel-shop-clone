import { env } from "@/configs/env";
import axios from "axios";

import {
  AUTH_USER_KEY,
  clearPersistedAuth,
  emitAuthLogout,
  getAccessToken,
  notifyAuthExpiry,
} from "../utils/authSession";

const axiosInstance = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60000,
  baseURL: env.API_ENDPOINT,
});

export const clearAccessToken = () => {
  delete axiosInstance.defaults.headers.common.Authorization;
};

const getAuthorizationHeader = (headers: unknown) => {
  if (!headers) {
    return undefined;
  }

  if (typeof (headers as { get?: unknown }).get === "function") {
    const axiosHeaders = headers as { get: (name: string) => string | undefined };
    return axiosHeaders.get("Authorization") || axiosHeaders.get("authorization");
  }

  const headerRecord = headers as Record<string, string | undefined>;
  return headerRecord.Authorization || headerRecord.authorization;
};

const getBearerToken = (authorizationHeader?: string) => {
  const bearerPrefix = "Bearer ";

  if (!authorizationHeader?.startsWith(bearerPrefix)) {
    return null;
  }

  return authorizationHeader.slice(bearerPrefix.length);
};

axiosInstance.interceptors.request.use( // phản hồi chiều đi lên server 
  (config) => {
    if (typeof window !== "undefined") { // kiểm tra code có có chạy trên trình duyệt ko 
      const accessToken = getAccessToken(); // mở localStorage lấy Token 

      if (accessToken) { // nếu đã đăng nhập 
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${accessToken}`; // đính kèm vào header ở dạng Bearer
      }
    }

    return config; // tiếp tục lên server 
  },
  (error) => Promise.reject(error) // nếu có lỗi thì báo lỗi 
);

axiosInstance.interceptors.response.use(  // phản hồi chiều về từ server 
  (response) => response.data, // lấy data trả về component
  async (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      const failedRequestToken = getBearerToken(getAuthorizationHeader(error.config?.headers));
      const currentToken = getAccessToken();

      if (failedRequestToken && currentToken && failedRequestToken !== currentToken) {
        return Promise.reject(error);
      }

      const hadUser = Boolean(  // kiểm tra xem máy đã từng lưu thông tin user chưa
        window.localStorage.getItem(AUTH_USER_KEY) || window.sessionStorage.getItem(AUTH_USER_KEY)
      );
      // bất kể có user hay ko, gặp lỗi 401 là dọn ổ cứng luôn
      clearPersistedAuth();
      // nếu trước đó có đăng nhập mà bị 401 ( hết hạn Token )
      if (hadUser) {
        notifyAuthExpiry(); // ghi lại vào bộ nhớ tạm " phiên đăng nhập hết hạn "
      }

      emitAuthLogout();  // chuyển về trang Login
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
