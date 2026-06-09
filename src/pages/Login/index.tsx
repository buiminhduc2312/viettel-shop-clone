import { useState } from "react";
import "../Register/Register.css";

const Login = ({
  onBack,
  onGoToRegister,
  onGoToForgotPassword,
}: {
  onBack: () => void;
  onGoToRegister: () => void;
  onGoToForgotPassword: () => void;
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !password) {
      setErrorMsg("Vui lòng nhập đầy đủ email và mật khẩu!");
      return;
    }

    setIsLoading(true);

    try {
      console.log("Đang gửi yêu cầu đăng nhập lên Backend...");
      const response = await fetch("http://localhost:3001/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Cất thẻ VIP
        localStorage.setItem("accessToken", data.token);
        localStorage.setItem("userRole", data.user.role);

        alert("Đăng nhập thành công! Chào Đức!");

        // Chuyển hướng
        if (data.user.role === "admin") {
          window.location.href = "/admin";
        } else {
          window.location.href = "/";
        }
      } else {
        setErrorMsg(data.message || "Tài khoản hoặc mật khẩu không chính xác!");
      }
    } catch (error) {
      console.error("Lỗi:", error);
      setErrorMsg("Mất kết nối với Backend. Bạn bật Terminal cổng 3001 chưa?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2 className="register-title">Đăng Nhập</h2>

      <p style={{ textAlign: "center", color: "#d1d5db", fontSize: "14px", margin: "0 0 24px" }}>
        Đăng nhập vào hệ thống quản lý
      </p>

      {errorMsg && (
        <div
          style={{
            color: "#ff4d4f",
            textAlign: "center",
            marginBottom: "15px",
            backgroundColor: "#ffe5e5",
            padding: "10px",
            borderRadius: "5px",
            fontWeight: "bold",
          }}
        >
          {errorMsg}
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Địa chỉ Email</label>
        <input
          type="text"
          className="form-input"
          placeholder="Ví dụ: admin@viettelstore.vn"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Mật khẩu</label>
        <input
          type="password"
          className="form-input"
          placeholder="Nhập mật khẩu..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />
        <div
          style={{
            textAlign: "right",
            marginTop: "8px",
            fontSize: "14px",
            color: "#ee0033",
            cursor: "pointer",
          }}
          onClick={onGoToForgotPassword}
        >
          Quên mật khẩu?
        </div>
      </div>

      <button
        className="btn-submit"
        onClick={handleLogin}
        disabled={isLoading}
        style={{ opacity: isLoading ? 0.7 : 1 }}
      >
        {isLoading ? "Đang đăng nhập..." : "Đăng Nhập"}
      </button>

      <div style={{ textAlign: "center", marginTop: "16px", fontSize: "14px", color: "#d1d5db" }}>
        Chưa có tài khoản?{" "}
        <span
          onClick={onGoToRegister}
          style={{ color: "#ee0033", cursor: "pointer", fontWeight: "bold" }}
        >
          Đăng ký ngay
        </span>
      </div>

      <div style={{ textAlign: "center", marginTop: "16px", fontSize: "14px" }}>
        <span
          onClick={onBack}
          style={{ color: "#888", cursor: "pointer", textDecoration: "underline" }}
        >
          Quay lại trang chủ
        </span>
      </div>
    </div>
  );
};

export default Login;
