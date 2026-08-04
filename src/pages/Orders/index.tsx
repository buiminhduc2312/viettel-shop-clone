import { useEffect, useState } from "react";
import { ClipboardList, PackageSearch } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { useOrders } from "../../hooks/useOrderHooks";
import { getOrderStatusLabel } from "../../utils/orderStatus";
import "./Orders.css";

const formatCurrency = (amount: number) => `${Number(amount || 0).toLocaleString("vi-VN")} ₫`;

const formatDateTime = (value?: string) => {
  if (!value) return "Không rõ";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Không rõ";
  return date.toLocaleString("vi-VN");
};

const Orders = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [successToast, setSuccessToast] = useState<string | null>(
    (location.state as { successMessage?: string } | null)?.successMessage ?? null
  );

  // Fetch current user's orders from the secured API so the page always reflects server-side order history.
  const { data: orders = [], isLoading, isError } = useOrders();

  useEffect(() => {
    // Consume redirect-based success feedback from checkout once, then let the page return to a clean URL state.
    const redirectedMessage = (location.state as { successMessage?: string } | null)?.successMessage;
    if (redirectedMessage) {
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    if (!successToast) return undefined;

    // Auto-hide the checkout success toast so it behaves like lightweight notification feedback.
    const timeoutId = window.setTimeout(() => {
      setSuccessToast(null);
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [successToast]);

  // Keep newest orders first because the most recent purchase is the one users usually want to inspect.
  const sortedOrders = [...orders].sort((a, b) => {
    const first = new Date(b.createdAt || "").getTime();
    const second = new Date(a.createdAt || "").getTime();
    return first - second;
  });

  if (isLoading) {
    return <div className="orders-status">Đang tải lịch sử đơn hàng...</div>;
  }

  if (isError) {
    return <div className="orders-status error">Không thể tải lịch sử đơn hàng. Vui lòng thử lại.</div>;
  }

  return (
    <div className="orders-page">
      <div className="orders-shell">
        {successToast && <div className="orders-toast success">{successToast}</div>}

        <div className="orders-hero">
          <div className="orders-hero-icon">
            <ClipboardList size={34} />
          </div>
          <div>
            <h1>Lịch sử đơn hàng</h1>
            <p>Theo dõi toàn bộ đơn bạn đã đặt, sắp xếp từ mới nhất đến cũ nhất.</p>
          </div>
        </div>

        {sortedOrders.length === 0 ? (
          <div className="orders-empty">
            <PackageSearch size={46} />
            <h3>Bạn chưa có đơn hàng nào</h3>
            <p>Hãy thêm sản phẩm vào giỏ và hoàn tất thanh toán để tạo đơn đầu tiên.</p>
            <button type="button" className="orders-primary-btn" onClick={() => navigate("/products")}>
              Mua sắm ngay
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {sortedOrders.map((order) => (
              <article key={order._id} className="orders-card">
                <div className="orders-card-head">
                  <div>
                    <span className="orders-label">Order ID</span>
                    <h3>#{order._id}</h3>
                  </div>
                  <span className={`orders-status-pill ${order.status}`}>{getOrderStatusLabel(order.status)}</span>
                </div>

                <div className="orders-meta-grid">
                  <div>
                    <span className="orders-label">Ngày tạo</span>
                    <strong>{formatDateTime(order.createdAt)}</strong>
                  </div>
                  <div>
                    <span className="orders-label">Tổng tiền</span>
                    <strong>{formatCurrency(order.totalAmount)}</strong>
                  </div>
                  <div>
                    <span className="orders-label">Số sản phẩm</span>
                    <strong>{order.products?.length || 0}</strong>
                  </div>
                </div>

                <div className="orders-card-footer">
                  <button
                    type="button"
                    className="orders-secondary-btn"
                    // Navigate to dedicated order detail route so the user can deep-link and use browser history naturally.
                    onClick={() => navigate(`/orders/${order._id}`)}
                  >
                    Xem chi tiết
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
