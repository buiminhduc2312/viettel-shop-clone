export interface AuthenticatedUser {
  id?: string;
  email?: string;
  role?: string;
  roleId?: string;
  name?: string;
  fullName?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  phone?: string;
  avatar?: string;
  skype?: string;
  telegram?: string;
  userId?: number;
  isEmailVerified?: boolean;
  isReferralTermsAccepted?: boolean;
}

export interface RawAuthenticatedUser {
  id?: string;
  _id?: string;
  email?: string;
  role?: string;
  roleId?: string;
  firstName?: string;
  lastName?: string;
  first_name?: string;
  last_name?: string;
  fullName?: string;
  name?: string;
  username?: string;
  phone?: string;
  avatar?: string;
  skype?: string;
  telegram?: string;
  user_id?: number;
  isEmailVerified?: boolean;
  isReferralTermsAccepted?: boolean;
}

export interface GetMeUserPayload {
  success?: boolean;
  user?: RawAuthenticatedUser;
}

export interface UpdateProfileUserPayload {
  success?: boolean;
  message?: string;
  data?: RawAuthenticatedUser;
}

export type AuthenticatedUserPayload =
  | RawAuthenticatedUser
  | GetMeUserPayload
  | UpdateProfileUserPayload
  | null
  | undefined;
