import { useState } from "react";
import { auth } from "../../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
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
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert(" Vui lòng nhập đầy đủ Email và Mật khẩu!");
      return;
    }

    setIsLoading(true);
    try {
      // Gửi thông tin đăng nhập lên Firebase để kiểm tra
      await signInWithEmailAndPassword(auth, email, password);
      alert(` Đăng nhập thành công!\nChào mừng bạn trở lại.`);
      onBack(); // Đăng nhập xong tự động quay về trang chủ
    } catch (error: any) {
      console.error(error);
      // Firebase dùng chung mã lỗi 'auth/invalid-credential' cho cả sai email hoặc sai mật khẩu để bảo mật
      if (error.code === "auth/invalid-credential" || error.code === "auth/user-not-found") {
        alert(" Tài khoản hoặc mật khẩu không chính xác! Vui lòng kiểm tra lại.");
      } else {
        alert(" Đăng nhập thất bại: " + error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2 className="register-title">Đăng Nhập</h2>

      <div className="form-group">
        <label className="form-label">Địa chỉ Email</label>
        <input
          type="email"
          className="form-input"
          placeholder="Nhập địa chỉ Email của bạn"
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
          placeholder="Nhập mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />

        <div style={{ textAlign: "right", marginTop: "8px" }}>
          <span
            onClick={onGoToForgotPassword}
            style={{ color: "#ee0033", fontSize: "13px", cursor: "pointer" }}
          >
            Quên mật khẩu?
          </span>
        </div>
      </div>

      <button className="btn-submit" onClick={handleLogin} disabled={isLoading}>
        {isLoading ? "Đang đăng nhập..." : "Đăng Nhập"}
      </button>

      <div style={{ textAlign: "center", marginTop: "16px", fontSize: "14px" }}>
        Chưa có tài khoản?{" "}
        <span onClick={onGoToRegister} style={{ color: "#ee0033", cursor: "pointer" }}>
          Đăng ký ngay
        </span>
      </div>
    </div>
  );
};

export default Login;
