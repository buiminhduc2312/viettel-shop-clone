import type {
  AuthenticatedUser,
  AuthenticatedUserPayload,
  GetMeUserPayload,
  RawAuthenticatedUser,
  UpdateProfileUserPayload,
} from "../types/authenticatedUser";

const isGetMePayload = (
  payload: AuthenticatedUserPayload
): payload is GetMeUserPayload => !!payload && typeof payload === "object" && "user" in payload;

const isUpdateProfilePayload = (
  payload: AuthenticatedUserPayload
): payload is UpdateProfileUserPayload =>
  !!payload && typeof payload === "object" && "data" in payload && !("user" in payload);

const extractUser = (payload: AuthenticatedUserPayload): RawAuthenticatedUser | undefined => {
  if (!payload) {
    return undefined;
  }

  if (isGetMePayload(payload)) {
    return payload.user;
  }

  // Hỗ trợ response đăng nhập có thể được bọc trong data.user sau các refactor API.
  if (typeof payload === "object" && payload && "data" in payload) {
    const nested = (payload as { data?: { user?: RawAuthenticatedUser } | RawAuthenticatedUser }).data;
    if (nested && typeof nested === "object" && "user" in nested) {
      return nested.user;
    }
  }

  if (isUpdateProfilePayload(payload)) {
    return payload.data;
  }

  return payload;
};

const buildFullName = (fullName?: string, firstName?: string, lastName?: string) => {
  if (fullName !== undefined) {
    return fullName;
  }

  if (firstName === undefined && lastName === undefined) {
    return undefined;
  }

  return [firstName, lastName].filter((part) => part !== undefined && part !== "").join(" ").trim();
};

export const normalizeUser = (payload: AuthenticatedUserPayload): AuthenticatedUser => {
  const user = extractUser(payload);

  if (!user) {
    return {};
  }

  const firstName = user.firstName ?? user.first_name;
  const lastName = user.lastName ?? user.last_name;

  return {
    id:
      user.id !== undefined
        ? String(user.id)
        : user._id !== undefined
          ? String(user._id)
          : undefined,
    email: user.email,
    role: user.role,
    roleId: user.roleId,
    name: user.name,
    fullName: buildFullName(user.fullName, firstName, lastName),
    firstName,
    lastName,
    username: user.username,
    phone: user.phone,
    avatar: user.avatar,
    skype: user.skype,
    telegram: user.telegram,
    userId: user.user_id,
    isEmailVerified: user.isEmailVerified,
    isReferralTermsAccepted: user.isReferralTermsAccepted,
  };
};
