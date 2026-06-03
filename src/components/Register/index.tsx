import { useState } from "react";
import { auth, db } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import "./Register.css";

const Register = ({ onBack, onGoToLogin }: { onBack: () => void; onGoToLogin: () => void }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert(" Vui lòng điền đầy đủ thông tin!");
      return;
    }

    setIsLoading(true);
    try {
      // 1. Tạo tài khoản trên Firebase
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Lưu thêm thông tin
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: name,
        email: email,
        createdAt: new Date().toISOString(),
      });

      alert(` Đăng ký thành công!\nChào mừng ${name} đến với Viettel Store.`);
      onBack();
    } catch (error: any) {
      console.error(error);
      if (error.code === "auth/email-already-in-use") {
        alert(" Email này đã được đăng ký bởi tài khoản khác!");
      } else if (error.code === "auth/weak-password") {
        alert(" Mật khẩu phải có ít nhất 6 ký tự!");
      } else {
        alert(" Đăng ký thất bại: " + error.message);
      }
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
          placeholder="Nhập họ tên của bạn"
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
          placeholder="Nhập email của bạn"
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
          placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)"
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
