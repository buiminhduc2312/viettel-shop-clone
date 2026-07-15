import { useEffect, useMemo, useState } from "react";

import { useAdminOrders, useUpdateOrderStatus } from "../../hooks/useOrderHooks";
import type { OrderDocument } from "../../services/order/types";
import type { OrderStatus } from "../../utils/orderStatus";
import { getOrderStatusLabel } from "../../utils/orderStatus";
import "../Admin/Admin.css";

const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  "pending",
  "processing",
  "shipping",
  "completed",
  "cancelled",
];

const formatCurrency = (amount: number) => `${Number(amount || 0).toLocaleString("vi-VN")} ₫`;

const formatDateTime = (value?: string) => {
  if (!value) return "Khong ro";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Khong ro";
  return date.toLocaleString("vi-VN");
};

const getCustomerLabel = (order: OrderDocument) => {
  if (typeof order.userId === "string") {
    return order.userId;
  }

  const fullName = [order.userId?.first_name, order.userId?.last_name].filter(Boolean).join(" ").trim();
  return fullName || order.userId?.username || order.userId?.email || "Khach hang";
};

const AdminOrders = () => {
  const { data: orders = [], isLoading, isError } = useAdminOrders();
  const { mutateAsync: updateOrderStatus, isPending: isUpdatingStatus } = useUpdateOrderStatus();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return undefined;

    const timeoutId = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const sortedOrders = useMemo(() => {
    return [...orders].sort((first, second) => {
      const secondTime = new Date(second.createdAt || "").getTime();
      const firstTime = new Date(first.createdAt || "").getTime();
      return secondTime - firstTime;
    });
  }, [orders]);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    try {
      setActiveOrderId(orderId);
      await updateOrderStatus({ id: orderId, status });
      setToastMessage("Cap nhat trang thai don hang thanh cong.");
    } catch (error: any) {
      console.error("Order status update failed:", {
        message: error?.message,
        response: error?.response?.data,
        status: error?.response?.status,
      });
      setToastMessage(error?.response?.data?.message || error?.message || "Khong the cap nhat trang thai don hang.");
    } finally {
      setActiveOrderId(null);
    }
  };

  return (
    <>
      <div className="admin-page-title">
        <h3>Orders</h3>
      </div>

      {toastMessage && (
        <div className={`admin-toast ${toastMessage.includes("thanh cong") ? "success" : "error"}`}>{toastMessage}</div>
      )}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Created At</th>
              <th>Total</th>
              <th>Current Status</th>
              <th className="admin-actions-td">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={6} className="admin-empty-state">
                  Dang tai du lieu don hang...
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={6} className="admin-empty-state">
                  Khong the tai danh sach don hang.
                </td>
              </tr>
            ) : sortedOrders.length > 0 ? (
              sortedOrders.map((order) => {
                const orderId = order._id || "";
                const isUpdatingThisOrder = isUpdatingStatus && activeOrderId === orderId;

                return (
                  <tr key={orderId}>
                    <td className="admin-order-id-cell">#{orderId}</td>
                    <td className="admin-order-customer-cell">{getCustomerLabel(order)}</td>
                    <td>{formatDateTime(order.createdAt)}</td>
                    <td className="admin-product-price">{formatCurrency(order.totalAmount)}</td>
                    <td className="admin-product-status">
                      <span className={`admin-status-badge admin-order-status ${order.status}`}>
                        {getOrderStatusLabel(order.status)}
                      </span>
                    </td>
                    <td className="admin-actions-td">
                      <select
                        className="admin-status-select"
                        value={order.status}
                        disabled={isUpdatingThisOrder}
                        onChange={(event) => handleStatusChange(orderId, event.target.value as OrderStatus)}
                      >
                        {ORDER_STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {getOrderStatusLabel(status)}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="admin-empty-state">
                  Chua co don hang nao.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AdminOrders;
