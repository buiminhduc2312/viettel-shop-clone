import { ArrowLeft, Package2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useOrderDetail } from "../../hooks/useOrderHooks";
import { getOrderStatusLabel } from "../../utils/orderStatus";
import "./OrderDetail.css";

const formatCurrency = (amount: number) => `${Number(amount || 0).toLocaleString("vi-VN")} ₫`;

const formatDateTime = (value?: string) => {
  if (!value) return "Không rõ";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Không rõ";
  return date.toLocaleString("vi-VN");
};

const OrderDetail = () => {
  const navigate = useNavigate();
  const { id = "" } = useParams();

  // Load the selected order from the secure detail endpoint so the detail screen always reflects server data.
  const { data: order, isLoading, isError } = useOrderDetail(id);

  if (isLoading) {
    return <div className="order-detail-status">Đang tải chi tiết đơn hàng...</div>;
  }

  if (isError) {
    return <div className="order-detail-status error">Không thể tải chi tiết đơn hàng. Vui lòng thử lại.</div>;
  }

  if (!order) {
    return <div className="order-detail-status error">Không tìm thấy đơn hàng.</div>;
  }

  return (
    <div className="order-detail-page">
      <div className="order-detail-shell">
        {/* Breadcrumb keeps users oriented when they land on a deep order detail URL from history or direct links. */}
        <nav className="order-detail-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Trang chủ</Link>
          <span>&gt;</span>
          <Link to="/orders">Lịch sử đơn hàng</Link>
          <span>&gt;</span>
          <span>Chi tiết đơn hàng</span>
        </nav>

        {/* Explicit back navigation returns users to the order list without relying on browser history state. */}
        <button type="button" className="order-detail-back-btn" onClick={() => navigate("/orders")}>
          <ArrowLeft size={18} /> Quay lại lịch sử đơn hàng
        </button>

        <div className="order-detail-hero">
          <div>
            <span className="order-detail-label">Order ID</span>
            <h1>#{order._id}</h1>
            <p>Đặt lúc {formatDateTime(order.createdAt)}</p>
          </div>
          <span className={`order-detail-status-pill ${order.status}`}>{getOrderStatusLabel(order.status)}</span>
        </div>

        <div className="order-detail-summary">
          <div className="order-detail-summary-item">
            <span className="order-detail-label">Tổng tiền</span>
            <strong>{formatCurrency(order.totalAmount)}</strong>
          </div>
          <div className="order-detail-summary-item">
            <span className="order-detail-label">Trạng thái</span>
            <strong>{getOrderStatusLabel(order.status)}</strong>
          </div>
          <div className="order-detail-summary-item">
            <span className="order-detail-label">Số sản phẩm</span>
            <strong>{order.products?.length || 0}</strong>
          </div>
        </div>

        <section className="order-detail-products">
          <div className="order-detail-section-head">
            <Package2 size={20} />
            <h2>Sản phẩm trong đơn</h2>
          </div>

          <div className="order-detail-list">
            {order.products?.map((product, index) => (
              <article key={`${product.productId}-${index}`} className="order-detail-card">
                <div className="order-detail-image-box">
                  <img
                    src={product.image || "https://via.placeholder.com/96"}
                    alt={product.name}
                    className="order-detail-image"
                  />
                </div>

                <div className="order-detail-info">
                  <h3>{product.name}</h3>
                  <div className="order-detail-info-grid">
                    <div>
                      <span className="order-detail-label">Đơn giá</span>
                      <strong>{formatCurrency(product.price)}</strong>
                    </div>
                    <div>
                      <span className="order-detail-label">Số lượng</span>
                      <strong>{product.quantity}</strong>
                    </div>
                    <div>
                      <span className="order-detail-label">Thành tiền</span>
                      <strong>{formatCurrency(product.price * product.quantity)}</strong>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default OrderDetail;
