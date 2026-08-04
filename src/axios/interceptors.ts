import { env } from "@/configs/env";
import axios from "axios";

import { emitAuthLogout, getAccessToken } from "../utils/authSession";

const axiosInstance = axios.create({
  headers: { "Content-Type": "application/json" },
  timeout: 60000,
  baseURL: env.API_ENDPOINT,
});

export const clearAccessToken = () => {
  delete axiosInstance.defaults.headers.common.Authorization;
};

axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const accessToken = getAccessToken();

      if (accessToken) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      // AuthContext owns storage, React state, cache and navigation teardown.
      // Every unauthorized response invalidates the current session.
      emitAuthLogout();
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
