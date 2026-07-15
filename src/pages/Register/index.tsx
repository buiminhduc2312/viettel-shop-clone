import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { useLoading } from "../../contexts/LoadingContext";
import { OApi } from "../../services/apiClient";
import { FULL_NAME_ERROR_MESSAGE, isValidFullName } from "../../utils/fullNameValidation";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const { setLoading } = useLoading();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [hasTouchedName, setHasTouchedName] = useState(false);

  const isNameInvalid = hasTouchedName && !isValidFullName(name);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setHasTouchedName(true);
    if (!isValidFullName(name)) {
      return;
    }

    if (password !== confirmPassword) {
      return;
    }

    try {
      setLoading(true);
      await OApi.auth.register({ name, email, password });
      navigate("/login");
    } catch (error) {
      console.error("Register failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2 className="register-title">Đăng ký tài khoản</h2>

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label>Họ và tên</label>
            <input
              type="text"
              value={name}
              onBlur={() => setHasTouchedName(true)}
              onChange={(e) => {
                setName(e.target.value);
                setHasTouchedName(true);
              }}
              minLength={2}
              maxLength={50}
              required
            />
            {isNameInvalid && <div className="form-validation-message">{FULL_NAME_ERROR_MESSAGE}</div>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Mật khẩu</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Nhập lại mật khẩu</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="register-btn">
            Đăng ký
          </button>
        </form>

        <div className="register-links">
          <p>
            Đã có tài khoản?{" "}
            <Link to="/login" className="link-highlight">
              Đăng nhập ngay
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

export default Register;
