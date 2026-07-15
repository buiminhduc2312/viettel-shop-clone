import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";
import { useLoading } from "../../contexts/LoadingContext";
import { useLogin } from "../../hooks/useAuthHooks";
import { OApi } from "../../services/apiClient";
import { AUTH_TOKEN_KEY, AUTH_TOKEN_LEGACY_KEY, consumeAuthMessage } from "../../utils/authSession";
import { normalizeUser } from "../../utils/userNormalizer";
import "./Login.css";

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutateAsync: loginUser, isPending } = useLogin();
  const { setLoading } = useLoading();
  const { saveUserToContext } = useAuth();

  useEffect(() => {
    setLoading(isPending);
    return () => setLoading(false);
  }, [isPending, setLoading]);

  useEffect(() => {
    consumeAuthMessage();
  }, [location.key]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response: any = await loginUser({ email, password });
      const payload = response?.data ?? response;
      const token =
        response?.token ||
        response?.accessToken ||
        payload?.token ||
        payload?.accessToken ||
        response?.data?.token ||
        response?.data?.accessToken;

      if (!token) {
        throw new Error("Phản hồi đăng nhập không có token");
      }

      {
        // Lưu token trước khi gọi API hồ sơ để interceptor gửi đúng phiên mới.
        // Lưu cả khóa chuẩn và khóa cũ để mọi guard/interceptor đều nhận cùng phiên.
        localStorage.setItem(AUTH_TOKEN_KEY, token);
        localStorage.setItem(AUTH_TOKEN_LEGACY_KEY, token);

        const loginUserData = normalizeUser(response?.user ? response : payload);
        if (!loginUserData.email && !loginUserData.id) {
          throw new Error("Phản hồi đăng nhập không có người dùng");
        }
        saveUserToContext(loginUserData);
        queryClient.setQueryData(["userProfile"], loginUserData);

        // Đồng bộ thông tin người dùng sau đăng nhập, nhưng không chặn phiên nếu API hồ sơ lỗi.
        try {
          const profileUser = normalizeUser(await OApi.auth.getMe());
          // Không ghi đè user đăng nhập bằng payload hồ sơ rỗng nếu API hồ sơ khác shape.
          if (profileUser.email || profileUser.id) {
            saveUserToContext(profileUser);
            queryClient.setQueryData(["userProfile"], profileUser);
            await queryClient.invalidateQueries({ queryKey: ["getMe"] });
          }
        } catch (profileError) {
          console.error("Không thể đồng bộ hồ sơ sau đăng nhập:", profileError);
        }

        setEmail("");
        setPassword("");

        const role = loginUserData.role || response?.user?.role || response?.data?.role || response?.role;
        navigate(role === "admin" || role === 1 ? "/admin" : "/", { replace: true });
      }
    } catch {
      setPassword("");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">Đăng nhập</h2>
        <form key={location.key} onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              name="email"
              type="email"
              value={email}
              autoComplete="email"
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="login-password">Mật khẩu</label>
            <input
              id="login-password"
              name="password"
              type="password"
              value={password}
              autoComplete="current-password"
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-btn" disabled={isPending}>
            Đăng nhập
          </button>
        </form>
        <div className="login-links">
          <Link to="/forgot-password" className="link-highlight">
            Quên mật khẩu?
          </Link>
          <p>
            Chưa có tài khoản?{" "}
            <Link to="/register" className="link-highlight">
              Đăng ký ngay
            </Link>
          </p>
          <Link to="/" className="link-highlight">
            Quay lại trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
