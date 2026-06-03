import axiosInstance from "@/axios/interceptors";

interface LoginPostRequest {
  email: string | undefined;
  password: string | undefined;
  reCaptchaToken: string | undefined;
}
interface LoginPostResponseDataUser {
  email: string;
  firstName: string;
  lastName: string;
  id: string;
  role: string;
  roleId: string;
  skype?: string;
  telegram?: string;
  user_id?: number;
  isEmailVerified: boolean;
  isReferralTermsAccepted?: boolean;
}

export function loginPost(data: LoginPostRequest): Promise<LoginPostResponseDataUser> {
  return axiosInstance({
    method: "POST",
    url: "/auth/login",
    data,
  });
}
