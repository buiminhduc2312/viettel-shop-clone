import { useState } from "react";
import { Search, MapPin, ShoppingCart, User, X } from "lucide-react";

const Header = ({
  cartCount,
  cartItems,
  searchTerm,
  onSearchChange,
  onNavigate,
  onGoHome,
  onGoToCart,
}: any) => {
  // Công tắc bật/tắt cái bảng giỏ hàng nhỏ gọn
  const [showCartDropdown, setShowCartDropdown] = useState(false);

  return (
    <header
      style={{
        backgroundColor: "#ee0033",
        color: "white",
        padding: "12px 0",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
        }}
      >
        {/* Logo Viettel Store */}
        <div
          onClick={onGoHome}
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            letterSpacing: "-1px",
          }}
        >
          viettel <span style={{ fontWeight: "normal", marginLeft: "5px" }}>store</span>
        </div>

        {/* Thanh Tìm Kiếm */}
        <div style={{ flex: 1, maxWidth: "500px", margin: "0 20px", position: "relative" }}>
          <Search
            size={18}
            style={{
              position: "absolute",
              left: "15px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#888",
            }}
          />
          <input
            type="text"
            placeholder="Bạn cần tìm sản phẩm nào..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 10px 10px 45px",
              borderRadius: "20px",
              border: "none",
              outline: "none",
              boxSizing: "border-box",
              fontSize: "14px",
            }}
          />
        </div>

        {/* Cụm Nút Chức Năng Bên Phải */}
        <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
          {/* Chọn Vị Trí */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            <MapPin size={20} />
            <div>
              <div style={{ opacity: 0.9 }}>Xem giá, tồn kho tại:</div>
              <div style={{ fontWeight: "bold", fontSize: "14px" }}>Toàn Quốc ∨</div>
            </div>
          </div>

          {/* Giỏ Hàng (Bật/Tắt Dropdown) */}
          <div style={{ position: "relative" }}>
            <div
              onClick={() => setShowCartDropdown(!showCartDropdown)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              <div style={{ position: "relative" }}>
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "-8px",
                      right: "-12px",
                      backgroundColor: "#ffc107",
                      color: "#000",
                      borderRadius: "50%",
                      padding: "2px 6px",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </div>
              <span style={{ marginTop: "4px", fontWeight: "bold" }}>Giỏ hàng</span>
            </div>

            {/* BẢNG GIỎ HÀNG THẢ XUỐNG (Mini Cart) */}
            {showCartDropdown && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  right: "-50px",
                  marginTop: "15px",
                  width: "320px",
                  backgroundColor: "#242424",
                  borderRadius: "8px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
                  border: "1px solid #444",
                  color: "#fff",
                  zIndex: 1001,
                  cursor: "default",
                }}
              >
                {/* Tiêu đề bảng */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "15px",
                    borderBottom: "1px solid #333",
                  }}
                >
                  <span style={{ fontWeight: "bold", fontSize: "15px" }}>
                    Giỏ hàng của bạn ({cartCount})
                  </span>
                  <X
                    size={18}
                    style={{ cursor: "pointer", color: "#888" }}
                    onClick={() => setShowCartDropdown(false)}
                  />
                </div>

                {/* Danh sách sản phẩm thu nhỏ */}
                <div style={{ maxHeight: "300px", overflowY: "auto", padding: "10px 15px" }}>
                  {cartItems.length === 0 ? (
                    <div
                      style={{
                        textAlign: "center",
                        padding: "30px 0",
                        color: "#888",
                        fontSize: "14px",
                      }}
                    >
                      Giỏ hàng đang trống
                    </div>
                  ) : (
                    cartItems.map((item: any, idx: number) => (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          gap: "15px",
                          marginBottom: "15px",
                          paddingBottom: "15px",
                          borderBottom: "1px solid #333",
                        }}
                      >
                        <div
                          style={{
                            width: "60px",
                            height: "60px",
                            backgroundColor: "#fff",
                            borderRadius: "4px",
                            padding: "4px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <img
                            src={item.product.image || "https://via.placeholder.com/60"}
                            alt={item.product.name}
                            style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                          />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: "14px", marginBottom: "5px", color: "#eee" }}>
                            {item.product.name}
                          </div>
                          <div style={{ color: "#ee0033", fontWeight: "bold", fontSize: "14px" }}>
                            {item.product.price}
                          </div>
                          <div style={{ fontSize: "13px", color: "#aaa", marginTop: "5px" }}>
                            Số lượng: {item.quantity}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* NÚT XEM CHI TIẾT GIỎ HÀNG */}
                <div
                  style={{
                    padding: "15px",
                    backgroundColor: "#1a1a1a",
                    borderBottomLeftRadius: "8px",
                    borderBottomRightRadius: "8px",
                  }}
                >
                  <button
                    onClick={() => {
                      setShowCartDropdown(false); // Ẩn cái bảng nhỏ đi
                      onGoToCart(); // Phóng sang trang Giỏ hàng lớn
                    }}
                    style={{
                      width: "100%",
                      padding: "12px",
                      backgroundColor: "#c42127",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      fontWeight: "bold",
                      fontSize: "15px",
                      cursor: "pointer",
                      transition: "0.2s",
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#ee0033")}
                    onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#c42127")}
                  >
                    Xem chi tiết giỏ hàng
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Đăng ký / Đăng nhập */}
          <div
            onClick={onNavigate}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              cursor: "pointer",
              fontSize: "12px",
            }}
          >
            <User size={24} />
            <span style={{ marginTop: "4px", fontWeight: "bold" }}>Đăng ký</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
