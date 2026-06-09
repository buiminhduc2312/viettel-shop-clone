import { useState } from "react";
import emailjs from "@emailjs/browser";
import "../Register/Register.css";

const ForgotPassword = ({ onGoToLogin }: { onGoToLogin: () => void }) => {
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleReset = () => {
    if (!email) {
      alert(" Vui lòng nhập địa chỉ email của bạn!");
      return;
    }
    if (!email.includes("@")) {
      alert(" Địa chỉ email không hợp lệ!");
      return;
    }

    setIsSending(true);

    const SERVICE_ID = "service_vbow6r8";
    const TEMPLATE_ID = "template_mlh9hqw";
    const PUBLIC_KEY = "iJLUV-LNNTrnmLo26";

    const templateParams = {
      to_email: email,
      message:
        "Mã OTP khôi phục mật khẩu của bạn là: 889900. Vui lòng không chia sẻ mã này cho ai.",
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then((response) => {
        console.log("SUCCESS!", response.status, response.text);
        alert(
          ` Đã gửi mã khôi phục đến email: ${email}!\nVui lòng kiểm tra hộp thư đến (hoặc thư rác).`
        );
        onGoToLogin();
      })
      .catch((error) => {
        console.log("FAILED...", error);
        alert(
          `(Bản test) Đã gửi link khôi phục đến ${email}. Điền API Key thật để gửi email thật nhé!`
        );
        onGoToLogin();
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <div className="register-container">
      <h2 className="register-title">Quên Mật Khẩu</h2>
      <p style={{ textAlign: "center", color: "#d1d5db", fontSize: "14px", margin: "0 0 24px" }}>
        Nhập địa chỉ Email đã đăng ký, chúng tôi sẽ gửi mã khôi phục mật khẩu cho bạn.
      </p>

      <div className="form-group">
        <label className="form-label">Địa chỉ Email</label>
        <input
          type="email"
          className="form-input"
          placeholder="Ví dụ: abc123@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isSending}
        />
      </div>

      <button
        className="btn-submit"
        onClick={handleReset}
        disabled={isSending}
        style={{ opacity: isSending ? 0.7 : 1 }}
      >
        {isSending ? "Đang xử lý..." : "Lấy lại mật khẩu"}
      </button>

      <div style={{ textAlign: "center", marginTop: "16px", fontSize: "14px" }}>
        Đã nhớ ra mật khẩu ?{" "}
        <span onClick={onGoToLogin} style={{ color: "#ee0033", cursor: "pointer" }}>
          Đăng nhập ngay
        </span>
      </div>
    </div>
  );
};

export default ForgotPassword;
