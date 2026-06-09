import { useState } from "react";
import { ArrowLeft, ShoppingCart, ShieldCheck, Cpu } from "lucide-react";

const ProductDetail = ({ product, onBack, onAddToCart }: any) => {
  // Công tắc bật/tắt bảng xác nhận mua hàng
  const [showConfirm, setShowConfirm] = useState(false);

  if (!product) return null;

  // Hàm xử lý khi khách bấm nút "Có"
  const handleConfirmBuy = () => {
    alert("Bạn đã mua thành công!");
    setShowConfirm(false); // Tắt bảng xác nhận đi
  };

  return (
    <div
      style={{
        padding: "40px 20px",
        maxWidth: "1200px",
        margin: "0 auto",
        color: "#fff",
        minHeight: "80vh",
        position: "relative",
      }}
    >
      {/* Nút Quay Lại */}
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
        <ArrowLeft size={20} /> Quay lại trang chủ
      </button>

      <div
        style={{
          display: "flex",
          gap: "40px",
          flexWrap: "wrap",
          backgroundColor: "#1a1a1a",
          padding: "30px",
          borderRadius: "12px",
        }}
      >
        {/* CỘT TRÁI: HÌNH ẢNH */}
        <div
          style={{
            flex: "1 1 400px",
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            textAlign: "center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={product.image || "https://via.placeholder.com/400"}
            alt={product.name}
            style={{ maxWidth: "100%", maxHeight: "400px", objectFit: "contain" }}
          />
        </div>

        {/* CỘT PHẢI: THÔNG TIN */}
        <div style={{ flex: "1 1 500px" }}>
          <h1 style={{ marginTop: 0, fontSize: "28px" }}>{product.name}</h1>

          <div style={{ color: "#ee0033", fontSize: "32px", fontWeight: "bold", margin: "15px 0" }}>
            {product.price || "Liên hệ"}
            {product.oldPrice && (
              <span
                style={{
                  fontSize: "18px",
                  color: "#888",
                  textDecoration: "line-through",
                  marginLeft: "15px",
                  fontWeight: "normal",
                }}
              >
                {product.oldPrice}
              </span>
            )}
          </div>

          <div
            style={{
              border: "1px solid #ee0033",
              borderRadius: "8px",
              overflow: "hidden",
              marginBottom: "25px",
            }}
          >
            <div
              style={{
                backgroundColor: "#ee0033",
                color: "#fff",
                padding: "8px 15px",
                fontWeight: "bold",
              }}
            >
              Khuyến mãi & Ưu đãi
            </div>
            <div
              style={{
                padding: "15px",
                fontSize: "14px",
                lineHeight: "1.6",
                backgroundColor: "#242424",
              }}
            >
              ✅ Tặng kèm củ sạc chính hãng 20W
              <br />
              ✅ Miễn phí giao hàng toàn quốc
              <br />✅ Giảm thêm 5% khi thanh toán qua VNPay
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#242424",
              padding: "20px",
              borderRadius: "8px",
              marginBottom: "25px",
            }}
          >
            <h3 style={{ marginTop: 0, borderBottom: "1px solid #444", paddingBottom: "10px" }}>
              Thông số kỹ thuật
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                lineHeight: "2.2",
                fontSize: "15px",
              }}
            >
              <li style={{ borderBottom: "1px dashed #444" }}>
                <strong>Mã máy (SKU):</strong> {product.id}
              </li>
              <li style={{ borderBottom: "1px dashed #444", textTransform: "capitalize" }}>
                <strong>Danh mục:</strong> {product.category || "Điện thoại"}
              </li>
              <li style={{ borderBottom: "1px dashed #444" }}>
                <Cpu size={16} style={{ verticalAlign: "middle", marginRight: "5px" }} />{" "}
                <strong>Mô tả:</strong> {product.promoText || "Đang cập nhật..."}
              </li>
              <li style={{ borderBottom: "1px dashed #444" }}>
                <ShieldCheck size={16} style={{ verticalAlign: "middle", marginRight: "5px" }} />{" "}
                <strong>Bảo hành:</strong> 12 Tháng chính hãng
              </li>
            </ul>
          </div>

          {/* === CỤM 2 NÚT BẤM === */}
          <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
            {/* Nút 1: Thêm vào giỏ */}
            <button
              onClick={() => onAddToCart(product)}
              style={{
                flex: 1,
                padding: "16px",
                backgroundColor: "transparent",
                color: "#ee0033",
                border: "2px solid #ee0033",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px",
                transition: "0.3s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(238, 0, 51, 0.1)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <ShoppingCart size={20} /> THÊM VÀO GIỎ
            </button>

            {/* Nút 2: Mua Ngay (Bật Modal Xác Nhận) */}
            <button
              onClick={() => setShowConfirm(true)}
              style={{
                flex: 1,
                padding: "16px",
                backgroundColor: "#ee0033",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c40029")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#ee0033")}
            >
              MUA NGAY
            </button>
          </div>
        </div>
      </div>

      {/* === BẢNG MODAL XÁC NHẬN MUA HÀNG === */}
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
              Bạn muốn mua mặt hàng này chứ?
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

export default ProductDetail;
