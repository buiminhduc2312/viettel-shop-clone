import { useState } from "react";
import { ArrowLeft, Trash2, ShoppingBag } from "lucide-react";

const Cart = ({ cartItems, onBack, onRemoveItem, onClearCart, onIncreaseQuantity }: any) => {
  // Công tắc bật/tắt bảng xác nhận thanh toán
  const [showConfirm, setShowConfirm] = useState(false);

  const calculateTotal = () => {
    return cartItems.reduce((total: number, item: any) => {
      const priceStr = item.product.price || "0";
      const priceNum = parseInt(priceStr.replace(/\D/g, "")) || 0;
      return total + priceNum * item.quantity;
    }, 0);
  };

  const handleConfirmBuy = () => {
    alert("Thanh toán thành công! Cảm ơn quý khách đã mua hàng.");
    setShowConfirm(false); // Đóng bảng xác nhận
    onClearCart();
  };

  return (
    <div
      style={{
        padding: "40px 20px",
        maxWidth: "1000px",
        margin: "0 auto",
        color: "#fff",
        minHeight: "80vh",
        position: "relative",
      }}
    >
      <button
        onClick={onBack}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "none",
          border: "none",
          color: "#ee0033",
          fontSize: "16px",
          cursor: "pointer",
          marginBottom: "20px",
          fontWeight: "bold",
        }}
      >
        <ArrowLeft size={20} /> Tiếp tục mua sắm
      </button>

      <h1
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          borderBottom: "1px solid #333",
          paddingBottom: "20px",
        }}
      >
        <ShoppingBag size={28} color="#ee0033" /> Giỏ hàng của bạn
      </h1>

      {cartItems.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 0",
            backgroundColor: "#1a1a1a",
            borderRadius: "12px",
            marginTop: "20px",
          }}
        >
          <ShoppingBag size={64} style={{ opacity: 0.2, marginBottom: "20px" }} />
          <h3>Giỏ hàng đang trống</h3>
          <p style={{ color: "#888", marginBottom: "20px" }}>Bạn chưa chọn sản phẩm nào để mua.</p>
          <button
            onClick={onBack}
            style={{
              padding: "12px 24px",
              backgroundColor: "#ee0033",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Quay lại trang chủ
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", gap: "30px", marginTop: "20px", flexWrap: "wrap" }}>
          {/* CỘT TRÁI: DANH SÁCH GIỎ HÀNG */}
          <div style={{ flex: "1 1 600px" }}>
            <div style={{ backgroundColor: "#1a1a1a", borderRadius: "12px", padding: "20px" }}>
              {cartItems.map((item: any, index: number) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    padding: "15px 0",
                    borderBottom: index < cartItems.length - 1 ? "1px solid #333" : "none",
                  }}
                >
                  <img
                    src={item.product.image || "https://via.placeholder.com/80"}
                    alt={item.product.name}
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "contain",
                      backgroundColor: "#fff",
                      borderRadius: "8px",
                      padding: "5px",
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: "0 0 10px 0", fontSize: "16px" }}>{item.product.name}</h4>
                    <div style={{ color: "#ee0033", fontWeight: "bold" }}>{item.product.price}</div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                      backgroundColor: "#242424",
                      padding: "5px 10px",
                      borderRadius: "8px",
                    }}
                  >
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#fff",
                        fontSize: "18px",
                        cursor: "pointer",
                        width: "24px",
                      }}
                    >
                      -
                    </button>
                    <span style={{ fontWeight: "bold" }}>{item.quantity}</span>
                    <button
                      onClick={() => onIncreaseQuantity(item.product)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#fff",
                        fontSize: "18px",
                        cursor: "pointer",
                        width: "24px",
                      }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      for (let i = 0; i < item.quantity; i++) onRemoveItem(item.product.id);
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#888",
                      cursor: "pointer",
                      padding: "10px",
                    }}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "20px", textAlign: "right" }}>
              <button
                onClick={() => {
                  if (window.confirm("Sếp có chắc muốn dọn sạch giỏ hàng không?")) onClearCart();
                }}
                style={{
                  background: "none",
                  border: "1px solid #888",
                  color: "#888",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Trash2 size={16} /> Xóa hết giỏ hàng
              </button>
            </div>
          </div>

          {/* CỘT PHẢI: THANH TOÁN */}
          <div style={{ flex: "1 1 300px" }}>
            <div
              style={{
                backgroundColor: "#1a1a1a",
                borderRadius: "12px",
                padding: "20px",
                position: "sticky",
                top: "20px",
              }}
            >
              <h3 style={{ marginTop: 0, borderBottom: "1px solid #333", paddingBottom: "15px" }}>
                Thông tin đơn hàng
              </h3>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  margin: "20px 0",
                  color: "#aaa",
                }}
              >
                <span>Tổng số lượng:</span>
                <span>
                  {cartItems.reduce((total: number, item: any) => total + item.quantity, 0)} sản
                  phẩm
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  margin: "20px 0",
                  fontSize: "18px",
                  fontWeight: "bold",
                }}
              >
                <span>Tổng cộng:</span>
                <span style={{ color: "#ee0033" }}>
                  {calculateTotal().toLocaleString("vi-VN")} ₫
                </span>
              </div>

              <button
                onClick={() => setShowConfirm(true)}
                style={{
                  width: "100%",
                  padding: "16px",
                  backgroundColor: "#ee0033",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "0.3s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c40029")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#ee0033")}
              >
                THANH TOÁN
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === BẢNG MODAL XÁC NHẬN THANH TOÁN === */}
      {showConfirm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              backgroundColor: "#242424",
              padding: "30px",
              borderRadius: "8px",
              width: "400px",
              textAlign: "center",
              border: "1px solid #444",
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: "25px", fontSize: "20px", color: "#fff" }}>
              Bạn muốn thanh toán đơn hàng này chứ?
            </h3>

            <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
              <button
                onClick={handleConfirmBuy}
                style={{
                  flex: 1,
                  padding: "12px",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Có
              </button>

              <button
                onClick={() => setShowConfirm(false)}
                style={{
                  flex: 1,
                  padding: "12px",
                  backgroundColor: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Không
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
