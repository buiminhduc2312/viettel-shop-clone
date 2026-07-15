import { createApi } from "./Api.ts";
import { HttpClient } from "./httpClient.ts";
import { getAccessToken } from "../utils/authSession.ts";
import axiosInstance from "@/axios/interceptors.ts";

class AppHttpClient extends HttpClient {
  constructor() {
    super({
      securityWorker: () => { // đọc token từ localStorage và đính kèm vào header Authorization
        const accessToken = getAccessToken();

        return accessToken
          ? {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          : {};
      },
    });
    this.instance = axiosInstance;
  }
}

export const OApi = createApi(new AppHttpClient());
