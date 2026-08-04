import React, { useEffect, useRef, useState } from "react";
import { User as UserIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useProfile } from "../../hooks/useProfile";
import { useUpdateProfile } from "../../hooks/useUpdateProfile";
import { FULL_NAME_ERROR_MESSAGE, isValidFullName } from "../../utils/fullNameValidation";
import "./Profile.css";

const Profile: React.FC = () => {
  const navigate = useNavigate();
  // Fetch the latest profile so account actions and editable fields stay in sync.
  const { data: user, isLoading, isError } = useProfile();
  const { mutate: updateProfile, isPending: isUpdating } = useUpdateProfile();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    avatar: "",
  });
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [avatarLoadFailed, setAvatarLoadFailed] = useState(false);
  const [hasTouchedFullName, setHasTouchedFullName] = useState(false);

  const displayFullName = user?.fullName || [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  const previewAvatar = isEditing ? formData.avatar : user?.avatar;
  const avatarSrc = avatarLoadFailed ? undefined : previewAvatar || undefined;
  const avatarKey = previewAvatar || "default-avatar";
  const previousAvatarRef = useRef<string | undefined>(previewAvatar);
  const isFullNameInvalid = isEditing && hasTouchedFullName && !isValidFullName(formData.fullName);

  useEffect(() => {
    if (previousAvatarRef.current !== previewAvatar) {
      previousAvatarRef.current = previewAvatar;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAvatarLoadFailed(false);
    }
  }, [previewAvatar]);

  useEffect(() => {
    if (user && isEditing) {
      // Pre-fill the edit form from the live profile so users never edit stale values.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        fullName: displayFullName,
        phone: user.phone || "",
        avatar: user.avatar || "",
      });
    }
  }, [displayFullName, user, isEditing]);

  if (isLoading) return <div className="profile-status">Đang tải thông tin...</div>;
  if (isError || !user) return <div className="profile-status error">Lỗi khi tải thông tin người dùng!</div>;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "fullName") {
      setHasTouchedFullName(true);
    }
  };

  const handleSave = () => {
    setMessage(null);
    setHasTouchedFullName(true);

    if (!isValidFullName(formData.fullName)) {
      setMessage({ type: "error", text: FULL_NAME_ERROR_MESSAGE });
      return;
    }

    updateProfile(formData, {
      onSuccess: () => {
        setMessage({ type: "success", text: "Cập nhật hồ sơ thành công!" });
        setIsEditing(false);
        setHasTouchedFullName(false);
      },
      onError: (error: any) => {
        setMessage({
          type: "error",
          text: error.response?.data?.message || "Cập nhật hồ sơ thất bại!",
        });
      },
    });
  };

  // Keep order history reachable from the account page because users expect purchase history near profile settings.
  const handleOrderHistoryNavigation = () => {
    navigate("/orders");
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar-frame">
            {avatarSrc ? (
              <img
                key={avatarKey}
                src={avatarSrc}
                alt={displayFullName || user.email || "Avatar"}
                className="profile-avatar"
                onError={() => setAvatarLoadFailed(true)}
              />
            ) : (
              <div className="profile-avatar-fallback">
                <UserIcon size={42} />
              </div>
            )}
          </div>
          <h2>Hồ Sơ Cá Nhân</h2>
        </div>

        {message && <div className={`profile-message ${message.type}`}>{message.text}</div>}

        <div className="profile-content">
          <div className="profile-account-panel">
            <span className="profile-section-label">Account</span>
            <div className="profile-account-links">
              {/* Group account shortcuts here so users can either edit identity or inspect past orders from one place. */}
              <button
                type="button"
                className="profile-account-link"
                onClick={() => {
                  setHasTouchedFullName(false);
                  setIsEditing(true);
                }}
              >
                Chỉnh sửa hồ sơ
              </button>
              <button type="button" className="profile-account-link" onClick={handleOrderHistoryNavigation}>
                Lịch sử đơn hàng
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Email (Không thể sửa)</label>
            <input type="email" value={user.email} disabled className="input-disabled" />
          </div>

          <div className="form-group">
            <label>Họ và tên</label>
            <input
              type="text"
              name="fullName"
              value={isEditing ? formData.fullName : displayFullName || "Chưa cập nhật"}
              onChange={handleInputChange}
              onBlur={() => setHasTouchedFullName(true)}
              disabled={!isEditing}
              className={!isEditing ? "input-readonly" : ""}
            />
            {isFullNameInvalid && <div className="form-validation-message">{FULL_NAME_ERROR_MESSAGE}</div>}
          </div>

          <div className="form-group">
            <label>Số điện thoại</label>
            <input
              type="text"
              name="phone"
              value={isEditing ? formData.phone : user.phone || "Chưa cập nhật"}
              onChange={handleInputChange}
              disabled={!isEditing}
              className={!isEditing ? "input-readonly" : ""}
            />
          </div>

          {isEditing && (
            <div className="form-group">
              <label>Đường dẫn Avatar (URL)</label>
              <input
                type="text"
                name="avatar"
                value={formData.avatar}
                onChange={handleInputChange}
                placeholder="Nhập URL ảnh đại diện mới"
              />
              <div className="profile-avatar-preview-note">Xem trước ảnh đại diện mới ở phía trên.</div>
            </div>
          )}
        </div>

        <div className="profile-actions">
          {!isEditing ? (
            <button
              className="btn-primary"
              onClick={() => {
                setHasTouchedFullName(false);
                setIsEditing(true);
              }}
            >
              Chỉnh sửa
            </button>
          ) : (
            <>
              <button
                className="btn-secondary"
                onClick={() => {
                  setIsEditing(false);
                  setMessage(null);
                  setHasTouchedFullName(false);
                }}
                disabled={isUpdating}
              >
                Hủy
              </button>
              <button className="btn-primary" onClick={handleSave} disabled={isUpdating}>
                {isUpdating ? "Đang lưu..." : "Lưu"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
