import { Api, HttpClient } from "./Api.ts";
import axiosInstance from "@/axios/interceptors.ts";

class AppHttpClient extends HttpClient {
  constructor() {
    super({});
    this.instance = axiosInstance;
  }
}

export const OApi = new Api(new AppHttpClient());
