import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  MapPin,
  ShoppingCart,
  User as UserIcon,
  X,
  LogOut,
  ChevronDown,
  LayoutDashboard,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";
import { useSearch } from "../../contexts/SearchContext";

import type { AuthenticatedUser } from "../../types/authenticatedUser";

import "./Header.css";

const Header = () => {
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [avatarLoadFailed, setAvatarLoadFailed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const { currentUser, handleLogout } = useAuth();
  const { cartItems, cartCount } = useCart();
  const { searchTerm, setSearchTerm } = useSearch();
  const previousAvatarRef = useRef<string | undefined>(currentUser?.avatar);

  const locationSearchTerm = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get("search") ?? "";
  }, [location.search]);

  useEffect(() => {
    if (location.pathname === "/products") {
      setSearchTerm(locationSearchTerm);
    }
  }, [location.pathname, locationSearchTerm, setSearchTerm]);

  const getDisplayName = (user: AuthenticatedUser | null) => {
    if (!user) return "Khách";

    return (
      user.fullName ||
      [user.firstName, user.lastName].filter(Boolean).join(" ").trim() ||
      user.name ||
      (user.email ? user.email.split("@")[0] : "Tài khoản")
    );
  };

  const currentAvatar = currentUser?.avatar;
  const avatarSrc = !avatarLoadFailed ? currentAvatar : undefined;
  const isAdminUser = currentUser?.role === "admin";
  const isAdminRoute = location.pathname.startsWith("/admin");

  useEffect(() => {
    if (previousAvatarRef.current !== currentAvatar) {
      previousAvatarRef.current = currentAvatar;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAvatarLoadFailed(false);
    }
  }, [currentAvatar]);

  // Keep dropdown navigation self-contained so menu state is always closed after routing.
  const handleProfileNavigation = () => {
    setShowUserDropdown(false);
    navigate("/profile");
  };

  // Send authenticated users straight to their personal order timeline from the account menu.
  const handleOrderHistoryNavigation = () => {
    setShowUserDropdown(false);
    navigate("/orders");
  };

  const handleWishlistNavigation = () => {
    setShowUserDropdown(false);
    navigate("/wishlist");
  };

  const handleAdminNavigation = () => {
    const lastAdminRoute = localStorage.getItem("lastAdminRoute");
    const nextRoute = lastAdminRoute?.startsWith("/admin") ? lastAdminRoute : "/admin/dashboard";

    setShowUserDropdown(false);
    navigate(nextRoute);
  };

  const executeLogout = async () => {
    setShowUserDropdown(false);
    await handleLogout();
    navigate("/login");
  };

  const submitSearch = () => {
    const nextKeyword = searchTerm.trim();
    const params = new URLSearchParams(location.pathname === "/products" ? location.search : "");

    if (nextKeyword) {
      params.set("search", nextKeyword);
    } else {
      params.delete("search");
    }

    params.delete("page");

    const nextQuery = params.toString();
    navigate(`/products${nextQuery ? `?${nextQuery}` : ""}`);
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitSearch();
  };

  return (
    <header className="header-container">
      <div className="header-content">
        <Link to="/" className="header-logo cursor-pointer">
          viettel <span>store</span>
        </Link>

        <form className="header-search-wrapper" onSubmit={handleSearchSubmit}>
          <button type="submit" className="header-search-button" aria-label="Tìm kiếm sản phẩm">
            <Search size={18} className="header-search-icon" />
          </button>
          <input
            type="text"
            placeholder="Bạn cần tìm sản phẩm nào..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="header-search-input"
          />
        </form>

        <div className="header-actions">
          <div className="header-location">
            <MapPin size={20} />
            <div>
              <div className="header-location-label">Xem giá, tồn kho tại:</div>
              <div className="header-location-value">Toàn Quốc ∨</div>
            </div>
          </div>

          <div className="cart-dropdown-container">
            <div
              onClick={() => setShowCartDropdown(!showCartDropdown)}
              className="header-action-btn"
            >
              <div className="cart-icon-wrapper">
                <ShoppingCart size={24} />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </div>
              <span className="header-action-text">Giỏ hàng</span>
            </div>

            {showCartDropdown && (
              <div className="cart-dropdown-menu">
                <div className="cart-dropdown-header">
                  <span className="cart-dropdown-title">Giỏ hàng của bạn ({cartCount})</span>
                  <X
                    size={18}
                    className="cart-dropdown-close"
                    onClick={() => setShowCartDropdown(false)}
                  />
                </div>

                <div className="cart-dropdown-body">
                  {cartItems.length === 0 ? (
                    <div className="cart-dropdown-empty">Giỏ hàng đang trống</div>
                  ) : (
                    cartItems.map((item: any, idx: number) => (
                      <div key={idx} className="cart-dropdown-item">
                        <div className="cart-dropdown-img-box">
                          <img
                            src={item.product.image || "https://via.placeholder.com/60"}
                            alt={item.product.name}
                            className="cart-dropdown-img"
                          />
                        </div>
                        <div className="cart-dropdown-info">
                          <div className="cart-dropdown-name">{item.product.name}</div>
                          <div className="cart-dropdown-price">
                            {item.product.price?.toLocaleString()} đ
                          </div>
                          <div className="cart-dropdown-qty">Số lượng: {item.quantity}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="cart-dropdown-footer">
                  <button
                    onClick={() => {
                      setShowCartDropdown(false);
                      navigate("/cart");
                    }}
                    className="btn-cart-detail"
                  >
                    Xem chi tiết giỏ hàng
                  </button>
                </div>
              </div>
            )}
          </div>

          {currentUser ? (
            <div className="header-account-logged-in">
              <div className="header-user-menu">
                <button
                  type="button"
                  className="header-user-trigger"
                  onClick={() => setShowUserDropdown((prev) => !prev)}
                >
                  <div className="header-user-avatar">
                    {avatarSrc ? (
                      <img
                        src={avatarSrc}
                        alt={getDisplayName(currentUser)}
                        className="header-user-avatar-img"
                        onError={() => setAvatarLoadFailed(true)}
                      />
                    ) : (
                      <UserIcon size={18} />
                    )}
                  </div>
                  <span className="header-user-name">Chào, {getDisplayName(currentUser)}</span>
                  <ChevronDown size={16} className="header-user-chevron" />
                </button>

                {showUserDropdown && (
                  <div className="header-user-dropdown">
                    <button
                      type="button"
                      className="header-user-dropdown-item"
                      onClick={handleProfileNavigation}
                    >
                      My Profile
                    </button>
                    <button
                      type="button"
                      className="header-user-dropdown-item"
                      onClick={handleOrderHistoryNavigation}
                    >
                      Order History
                    </button>
                    <button
                      type="button"
                      className="header-user-dropdown-item"
                      onClick={handleWishlistNavigation}
                    >
                      My Wishlist
                    </button>
                    {isAdminUser && !isAdminRoute && (
                      <button
                        type="button"
                        className="header-user-dropdown-item header-admin-dropdown-item"
                        onClick={handleAdminNavigation}
                      >
                        Admin Panel <LayoutDashboard size={14} />
                      </button>
                    )}
                    <button
                      type="button"
                      className="header-user-dropdown-item logout"
                      onClick={executeLogout}
                    >
                      Logout <LogOut size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="header-account-logged-out">
              <div onClick={() => navigate("/login")} className="header-action-btn">
                <UserIcon size={24} />
                <span className="header-action-text">Đăng nhập</span>
              </div>

              <div onClick={() => navigate("/register")} className="header-action-btn">
                <UserIcon size={24} />
                <span className="header-action-text">Đăng ký</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
