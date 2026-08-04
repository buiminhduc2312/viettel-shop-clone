import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useForgotPassword, useResetPassword } from "../../hooks/useAuthHooks";
import "./ForgotPassword.css";

const ForgotPassword = () => {  // forgot password page component
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);  // step 1: request reset token, step 2: reset password with token

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [jwtToken, setJwtToken] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const { mutate: sendEmail, isPending: isSending } = useForgotPassword();
  const { mutate: resetPassword, isPending: isResetting } = useResetPassword();

  const handleRequestToken = () => {  // request reset token and show success or error message
    setErrorMessage("");
    setSuccessMessage("");

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setErrorMessage("Vui lòng nhập địa chỉ email hợp lệ!");
      return;
    }

    sendEmail(
      { email },
      {
        onSuccess: (res: any) => {
          // Kiểm tra dữ liệu trả về từ backend trước khi chuyển sang bước nhập OTP.
          const payload = res?.data ?? res;
          if (!payload?.resetToken) {
            setErrorMessage("Không nhận được mã khôi phục. Vui lòng thử lại sau.");
            return;
          }

          setJwtToken(payload.resetToken);
          setSuccessMessage(payload.message || "Đã gửi mã xác nhận.");
          setStep(2);
        },
        onError: (error: any) => {
          setErrorMessage(
            error.response?.data?.message || "Hệ thống đang bận, vui lòng thử lại sau."
          );
        },
      }
    );
  };

  const handleResetPassword = () => {
    setErrorMessage("");

    if (!otp || otp.length !== 6) {
      setSuccessMessage("");
      setErrorMessage("Mã xác nhận phải bao gồm đúng 6 chữ số.");
      return;
    }
    if (!newPassword || newPassword.length < 8) {
      setSuccessMessage("");
      setErrorMessage("Mật khẩu mới phải có ít nhất 8 ký tự.");
      return;
    }

    resetPassword(
      { otp, newPassword, resetToken: jwtToken },
      {
        onSuccess: () => {
          navigate("/login");
        },
        onError: (error: any) => {
          setSuccessMessage("");
          setErrorMessage(
            error.response?.data?.message || "Mã xác nhận không hợp lệ hoặc đã hết hạn."
          );
        },
      }
    );
  };

  return (
    <div className="forgot-page-wrapper">
      <div className="forgot-container">
        <h2 className="forgot-title">Khôi phục mật khẩu</h2>

        {errorMessage && <div className="forgot-alert-error">{errorMessage}</div>}
        {successMessage && step === 2 && (
          <div className="forgot-alert-success">{successMessage}</div>
        )}

        {step === 1 && (
          <>
            <p className="forgot-step-desc">
              Nhập email đã đăng ký, hệ thống sẽ gửi mã xác nhận an toàn.
            </p>
            <input
              type="email"
              className="forgot-input"
              placeholder="Ví dụ: abc123@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSending}
            />
            <button className="forgot-btn" onClick={handleRequestToken} disabled={isSending}>
              {isSending ? "Đang xử lý..." : "Gửi mã xác nhận"}
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <p className="forgot-step-desc">
              Đang khôi phục mật khẩu cho: <strong>{email}</strong>
            </p>

            <input
              type="text"
              className="forgot-input"
              placeholder="Nhập mã xác nhận 6 số từ email"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              disabled={isResetting}
              maxLength={6}
              autoComplete="one-time-code"
            />

            <input
              type="password"
              className="forgot-input"
              placeholder="Nhập mật khẩu mới (tối thiểu 8 ký tự)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={isResetting}
              autoComplete="new-password"
            />

            <button className="forgot-btn" onClick={handleResetPassword} disabled={isResetting}>
              {isResetting ? "Đang cập nhật..." : "Lưu mật khẩu mới"}
            </button>
            <button
              className="forgot-btn-text"
              onClick={() => {
                setStep(1);
                setErrorMessage("");
                setSuccessMessage("");
              }}
            >
              Nhập lại email khác
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
