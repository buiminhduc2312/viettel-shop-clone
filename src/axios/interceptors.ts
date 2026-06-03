import { env } from "@/configs/env";
import axios from "axios";
// import { signOut } from "next-auth/react";

const axiosInstance = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60000,
  baseURL: env.API_ENDPOINT,
});

export const clearAccessToken = () => {
  delete axiosInstance.defaults.headers.common["Authorization"];
};

axiosInstance.interceptors.request.use(
  (config) => {
    // if (typeof window !== "undefined") {
    //   const accessToken = window.localStorage.getItem("accessToken");
    //   if (accessToken) {
    //     config.headers.Authorization = `Bearer ${accessToken}`;
    //   }
    // }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    // if (error.response?.status === 401) {
    //   if (typeof window !== "undefined") {
    //     window.localStorage.removeItem("accessToken");
    //   }
    //   await signOut();
    // }
    return Promise.reject(error);
  }
);

export default axiosInstance;
