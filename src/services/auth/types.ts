export interface LoginRequest {
  email?: string;
  password?: string;
  reCaptchaToken?: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  otp: string;
  newPassword: string;
  resetToken: string;
}

export interface LoginResponse {
  email: string;
  firstName: string;
  lastName: string;
  id: string;
  role: string;
  roleId: string;
  phone?: string;
  avatar?: string;
  skype?: string;
  telegram?: string;
  /** @format int64 */
  user_id?: number;
  isEmailVerified: boolean;
  isReferralTermsAccepted?: boolean;
  token?: string;
}

export interface RegisterRequest {
  name?: string;
  email?: string;
  password?: string;
}

export interface GeneralAuthResponse {
  success: boolean;
  message?: string;
}

export interface GetMeResponse {
  success: boolean;
  user: LoginResponse;
}
