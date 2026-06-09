import { useState } from "react";
import "./Register.css";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Register = ({ onBack, onGoToLogin }: { onBack: () => void; onGoToLogin: () => void }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    setIsLoading(true);
    try {
      const nameParts = name.trim().split(" ");
      const firstName = nameParts[0];
      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : firstName;

      const response = await fetch("http://localhost:3001/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
          username: email,
          firstName: firstName,
          lastName: lastName,
          first_name: firstName,
          last_name: lastName,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`Đăng ký thành công!\nChào mừng ${name} đến với Viettel Store.`);
        onGoToLogin();
      } else {
        alert("Đăng ký thất bại: " + (data.message || "Kiểm tra lại dữ liệu"));
      }
    } catch (error) {
      console.error(error);
      alert("Không thể kết nối đến máy chủ.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2 className="register-title">Đăng Ký Tài Khoản</h2>

      <div className="form-group">
        <label className="form-label">Họ và tên</label>
        <input
          type="text"
          className="form-input"
          placeholder="Nhập họ tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Địa chỉ Email</label>
        <input
          type="email"
          className="form-input"
          placeholder="Nhập email"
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
      </div>

      <button className="btn-submit" onClick={handleRegister} disabled={isLoading}>
        {isLoading ? "Đang xử lý..." : "Đăng Ký"}
      </button>

      <div style={{ textAlign: "center", marginTop: "16px", fontSize: "14px" }}>
        Đã có tài khoản?{" "}
        <span onClick={onGoToLogin} style={{ color: "#ee0033", cursor: "pointer" }}>
          Đăng nhập ngay
        </span>
      </div>
    </div>
  );
};

export default Register;
