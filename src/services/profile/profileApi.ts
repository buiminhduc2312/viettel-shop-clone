import type { GetMeResponse } from "../auth/types";
import type { UpdateProfileRequest, UpdateProfileResponse } from "./types";
import { ContentType, type HttpClient, type RequestParams } from "../httpClient";

export const createProfileApi = <SecurityDataType>(http: HttpClient<SecurityDataType>) => ({
  getMe: (params: RequestParams = {}) =>
    http.request<GetMeResponse, any>({
      path: `/users/me`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    }),

  updateProfile: (body: UpdateProfileRequest, params: RequestParams = {}) =>
    http.request<UpdateProfileResponse, any>({
      path: `/users/profile`,
      method: "PUT",
      body,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),
});

