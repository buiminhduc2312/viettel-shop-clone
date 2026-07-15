import type { GeneralAuthResponse, LoginResponse } from "../auth/types";

export interface UpdateProfileRequest {
  fullName?: string;
  phone?: string;
  avatar?: string;
}

export interface UpdateProfileResponse extends GeneralAuthResponse {
  data?: LoginResponse;
}
