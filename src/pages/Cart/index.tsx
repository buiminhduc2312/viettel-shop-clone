import { useState } from "react";
import { ArrowLeft, Trash2, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useCart } from "../../contexts/CartContext";
import { useCreateOrder } from "../../hooks/useCartHooks";
import type { CartItem } from "../../types";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, handleAddToCart, handleRemoveFromCart, handleClearCart } = useCart();
  const [showConfirm, setShowConfirm] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const { mutateAsync: createOrder, isPending: isCreatingOrder } = useCreateOrder();

  const getProductPrice = (item: CartItem) => {
    const rawPrice = item.product.price;
    return typeof rawPrice === "number"
      ? rawPrice
      : parseInt((rawPrice || "0").replace(/\D/g, ""), 10) || 0;
  };

  const calculateTotal = () =>
    cartItems.reduce((total: number, item: CartItem) => total + getProductPrice(item) * item.quantity, 0);

  const handleConfirmBuy = async () => {
    try {
      setCheckoutError("");

      // Snapshot current cart items into the backend order payload before any client-side cleanup happens.
      const products = cartItems.map((item: CartItem) => ({
        productId: String(item.product.id),
        name: item.product.name,
        image: item.product.image || "",
        price: getProductPrice(item),
        quantity: item.quantity,
      }));

      await createOrder({ products });

      // Only clear local cart after the order is stored; the backend order flow already consumes reserved cart stock.
      setShowConfirm(false);
      handleClearCart({ skipServerSync: true });

      // Navigate user to Order History after successful checkout and hand off a toast message to that screen.
      navigate("/orders", {
        state: {
          successMessage: "Đặt hàng thành công!",
        },
      });
    } catch (error: any) {
      setCheckoutError(error.response?.data?.message || "Đặt hàng thất bại. Vui lòng thử lại.");
    }
  };

  return (
    <div className="cart-container">
      <button onClick={() => navigate("/")} className="cart-back-btn">
        <ArrowLeft size={20} /> Tiếp tục mua sắm
      </button>

      <h1 className="cart-title">
        <ShoppingBag size={28} color="#ee0033" /> Giỏ hàng của bạn
      </h1>

      {checkoutError && <div className="cart-inline-message error">{checkoutError}</div>}

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <ShoppingBag size={64} className="cart-empty-icon" />
          <h3>Giỏ hàng đang trống</h3>
          <p>Bạn chưa chọn sản phẩm nào để mua.</p>
          <button onClick={() => navigate("/")} className="btn-return-home">
            Quay lại trang chủ
          </button>
        </div>
      ) : (
        <div className="cart-content-wrapper">
          <div className="cart-left-column">
            <div className="cart-items-list">
              {cartItems.map((item: CartItem, index: number) => (
                <div key={index} className="cart-item">
                  <img
                    src={item.product.image || "https://via.placeholder.com/80"}
                    alt={item.product.name}
                    className="cart-item-image"
                  />

                  <div className="cart-item-info">
                    <h4>{item.product.name}</h4>
                    <div className="cart-item-price">{item.product.price}</div>
                  </div>

                  <div className="quantity-controls">
                    <button
                      onClick={() => handleRemoveFromCart(item.product.id)}
                      className="btn-qty"
                    >
                      -
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button onClick={() => handleAddToCart(item.product)} className="btn-qty">
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      for (let i = 0; i < item.quantity; i += 1) {
                        handleRemoveFromCart(item.product.id);
                      }
                    }}
                    className="btn-delete-item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>

            <div className="clear-cart-wrapper">
              <button
                onClick={() => {
                  if (window.confirm("Bạn có chắc muốn dọn sạch giỏ hàng không?")) {
                    handleClearCart();
                  }
                }}
                className="btn-clear-cart"
              >
                <Trash2 size={16} /> Xóa hết giỏ hàng
              </button>
            </div>
          </div>

          <div className="cart-right-column">
            <div className="cart-summary-box">
              <h3>Thông tin đơn hàng</h3>

              <div className="summary-row">
                <span>Tổng số lượng:</span>
                <span>
                  {cartItems.reduce((total: number, item: CartItem) => total + item.quantity, 0)}{" "}
                  sản phẩm
                </span>
              </div>

              <div className="summary-row total">
                <span>Tổng cộng:</span>
                <span className="total-price">{calculateTotal().toLocaleString("vi-VN")} ₫</span>
              </div>

              <button onClick={() => setShowConfirm(true)} className="btn-checkout" disabled={isCreatingOrder}>
                {isCreatingOrder ? "ĐANG XỬ LÝ..." : "THANH TOÁN"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Bạn muốn thanh toán đơn hàng này chứ?</h3>
            <div className="modal-buttons">
              <button onClick={handleConfirmBuy} className="btn-confirm-yes" disabled={isCreatingOrder}>
                {isCreatingOrder ? "ĐANG XỬ LÝ..." : "Có"}
              </button>
              <button onClick={() => setShowConfirm(false)} className="btn-confirm-no" disabled={isCreatingOrder}>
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
