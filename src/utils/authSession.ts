export const AUTH_TOKEN_KEY = "accessToken";
export const AUTH_TOKEN_LEGACY_KEY = "token";
export const AUTH_REFRESH_TOKEN_KEY = "refreshToken";
export const AUTH_REFRESH_TOKEN_LEGACY_KEY = "refresh_token";
export const AUTH_USER_KEY = "user";
export const AUTH_MESSAGE_KEY = "authMessage";
export const CART_STORAGE_KEY = "cartItems";
export const AUTH_LOGOUT_EVENT = "app:auth-logout";
export const SESSION_CLEARED_EVENT = "app:session-cleared";
export const SESSION_EXPIRED_MESSAGE = "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";

export const getAccessToken = () => {
  if (typeof window === "undefined") {
    return null;
  }

  // accessToken is the canonical session credential. Do not fall back to the
  // legacy key: otherwise removing accessToken leaves the app authenticated.
  return window.localStorage.getItem(AUTH_TOKEN_KEY) || window.sessionStorage.getItem(AUTH_TOKEN_KEY);
};

export const clearPersistedAuth = () => {
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
  window.localStorage.removeItem(AUTH_TOKEN_LEGACY_KEY);
  window.localStorage.removeItem(AUTH_REFRESH_TOKEN_KEY);
  window.localStorage.removeItem(AUTH_REFRESH_TOKEN_LEGACY_KEY);
  window.localStorage.removeItem(AUTH_USER_KEY);
  window.localStorage.removeItem(CART_STORAGE_KEY);
  window.sessionStorage.removeItem(AUTH_TOKEN_KEY);
  window.sessionStorage.removeItem(AUTH_TOKEN_LEGACY_KEY);
  window.sessionStorage.removeItem(AUTH_REFRESH_TOKEN_KEY);
  window.sessionStorage.removeItem(AUTH_REFRESH_TOKEN_LEGACY_KEY);
  window.sessionStorage.removeItem(AUTH_USER_KEY);
  window.sessionStorage.removeItem(AUTH_MESSAGE_KEY);
  window.sessionStorage.removeItem(CART_STORAGE_KEY);
};

export const notifyAuthExpiry = (message = SESSION_EXPIRED_MESSAGE) => {
  window.sessionStorage.setItem(AUTH_MESSAGE_KEY, message);
};

export const consumeAuthMessage = () => {
  const message = window.sessionStorage.getItem(AUTH_MESSAGE_KEY);

  if (message) {
    window.sessionStorage.removeItem(AUTH_MESSAGE_KEY);
  }

  return message;
};

export const emitAuthLogout = () => {
  window.dispatchEvent(new CustomEvent(AUTH_LOGOUT_EVENT));
};

export const emitSessionCleared = () => {
  window.dispatchEvent(new CustomEvent(SESSION_CLEARED_EVENT));
};
