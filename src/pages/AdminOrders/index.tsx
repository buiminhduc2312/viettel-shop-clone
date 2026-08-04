import { useEffect, useMemo, useState } from "react";

import { useAdminOrders, useUpdateOrderStatus } from "../../hooks/useOrderHooks";
import type { OrderDocument } from "../../services/order/types";
import type { OrderStatus } from "../../utils/orderStatus";
import { getOrderStatusLabel } from "../../utils/orderStatus";
import "../Admin/Admin.css";

type SortField = "createdAt" | "totalAmount";
type SortDirection = "asc" | "desc";

const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  "pending",
  "processing",
  "shipping",
  "completed",
  "cancelled",
];

const STATUS_FILTERS: Array<{ label: string; value?: OrderStatus }> = [
  { label: "All" },
  ...ORDER_STATUS_OPTIONS.map((status) => ({
    label: getOrderStatusLabel(status),
    value: status,
  })),
];

const formatCurrency = (amount: number) => `${Number(amount || 0).toLocaleString("vi-VN")} ₫`;

const formatDateTime = (value?: string) => {
  if (!value) return "Unknown";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleString("vi-VN");
};

const getCustomerLabel = (order: OrderDocument) => {
  if (typeof order.userId === "string") return order.userId;

  const fullName = [order.userId?.first_name, order.userId?.last_name]
    .filter(Boolean)
    .join(" ")
    .trim();
  return fullName || order.userId?.username || order.userId?.email || "Customer";
};

const getCustomerSearchText = (order: OrderDocument) => {
  if (typeof order.userId === "string") return order.userId;

  return [
    order.userId?.email,
    order.userId?.username,
    order.userId?.first_name,
    order.userId?.last_name,
  ]
    .filter(Boolean)
    .join(" ");
};

const StatusBadge = ({ status }: { status: OrderStatus }) => (
  <span className={`admin-status-badge admin-order-status ${status}`}>
    {getOrderStatusLabel(status)}
  </span>
);

const LoadingRows = () => (
  <>
    {Array.from({ length: 5 }, (_, index) => (
      <tr key={index} className="admin-order-skeleton-row" aria-hidden="true">
        {Array.from({ length: 6 }, (_, cellIndex) => (
          <td key={cellIndex}>
            <span className="admin-skeleton-line" />
          </td>
        ))}
      </tr>
    ))}
  </>
);

const AdminOrders = () => {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const {
    data: allOrdersData,
    isLoading: isStatisticsLoading,
    isError: isStatisticsError,
  } = useAdminOrders();
  const {
    data: ordersData,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminOrders(selectedStatus);
  const { mutateAsync: updateOrderStatus, isPending: isUpdatingStatus } = useUpdateOrderStatus();
  const allOrders = useMemo(() => allOrdersData ?? [], [allOrdersData]);
  const orders = useMemo(() => ordersData ?? [], [ordersData]);

  useEffect(() => {
    if (!toastMessage) return undefined;

    const timeoutId = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const statistics = useMemo(() => {
    return ORDER_STATUS_OPTIONS.reduce(
      (counts, status) => ({
        ...counts,
        [status]: allOrders.filter((order) => order.status === status).length,
      }),
      { pending: 0, processing: 0, shipping: 0, completed: 0, cancelled: 0 } as Record<
        OrderStatus,
        number
      >
    );
  }, [allOrders]);

  const visibleOrders = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
    const matchingOrders = orders.filter((order) => {
      if (!normalizedSearch) return true;

      const orderId = order._id || "";
      return [orderId, getCustomerSearchText(order)]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalizedSearch);
    });

    return matchingOrders.sort((first, second) => {
      const firstValue =
        sortField === "totalAmount"
          ? Number(first.totalAmount || 0)
          : new Date(first.createdAt || "").getTime();
      const secondValue =
        sortField === "totalAmount"
          ? Number(second.totalAmount || 0)
          : new Date(second.createdAt || "").getTime();

      return (firstValue - secondValue) * (sortDirection === "asc" ? 1 : -1);
    });
  }, [orders, searchTerm, sortDirection, sortField]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((currentDirection) => (currentDirection === "asc" ? "desc" : "asc"));
      return;
    }

    setSortField(field);
    setSortDirection("desc");
  };

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    if (isUpdatingStatus) return;

    try {
      setActiveOrderId(orderId);
      await updateOrderStatus({ id: orderId, status });
      setToastMessage("Order status updated successfully.");
    } catch (error: any) {
      setToastMessage(
        error?.response?.data?.message || error?.message || "Unable to update order status."
      );
    } finally {
      setActiveOrderId(null);
    }
  };

  return (
    <section className="admin-orders-page">
      <div className="admin-page-title admin-orders-title">
        <div>
          <h3>Orders</h3>
          <p>Manage customer orders and fulfillment status.</p>
        </div>
        {isFetching && !isLoading && <span className="admin-refresh-indicator">Refreshing...</span>}
      </div>

      {toastMessage && <div className="admin-toast success">{toastMessage}</div>}

      <div className="admin-order-tabs" role="tablist" aria-label="Filter orders by status">
        {STATUS_FILTERS.map((filter) => {
          const isActive = selectedStatus === filter.value;

          return (
            <button
              key={filter.value ?? "all"}
              className={`admin-order-tab ${isActive ? "active" : ""}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedStatus(filter.value)}
            >
              {filter.label}
              <span className="admin-order-tab-count">
                {isStatisticsLoading || isStatisticsError
                  ? "—"
                  : filter.value
                    ? statistics[filter.value]
                    : allOrders.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="admin-order-toolbar">
        <div className="admin-order-search-wrap">
          <span className="admin-order-search-icon" aria-hidden="true">
            ⌕
          </span>
          <input
            className="admin-order-search"
            type="search"
            value={searchTerm}
            placeholder="Search order ID, email or username..."
            aria-label="Search orders"
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
        <div className="admin-order-sort-actions" aria-label="Sort orders">
          <button
            className={`admin-sort-button ${sortField === "createdAt" ? "active" : ""}`}
            type="button"
            onClick={() => handleSort("createdAt")}
          >
            Created {sortField === "createdAt" && (sortDirection === "asc" ? "↑" : "↓")}
          </button>
          <button
            className={`admin-sort-button ${sortField === "totalAmount" ? "active" : ""}`}
            type="button"
            onClick={() => handleSort("totalAmount")}
          >
            Total {sortField === "totalAmount" && (sortDirection === "asc" ? "↑" : "↓")}
          </button>
        </div>
      </div>

      <div className="admin-table-container admin-orders-table-container">
        <table className="admin-table admin-orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Created At</th>
              <th className="admin-actions-td">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <LoadingRows />
            ) : isError ? (
              <tr>
                <td colSpan={6} className="admin-empty-state admin-order-feedback">
                  <strong>Unable to load orders</strong>
                  <span>Please try again.</span>
                  <button className="admin-retry-button" type="button" onClick={() => refetch()}>
                    Retry
                  </button>
                </td>
              </tr>
            ) : visibleOrders.length > 0 ? (
              visibleOrders.map((order) => {
                const orderId = order._id || "";
                const isUpdatingThisOrder = isUpdatingStatus && activeOrderId === orderId;

                return (
                  <tr key={orderId}>
                    <td className="admin-order-id-cell">#{orderId}</td>
                    <td className="admin-order-customer-cell">
                      <strong>{getCustomerLabel(order)}</strong>
                      {typeof order.userId !== "string" && order.userId?.email && (
                        <small>{order.userId.email}</small>
                      )}
                    </td>
                    <td className="admin-product-price">{formatCurrency(order.totalAmount)}</td>
                    <td className="admin-product-status">
                      <StatusBadge status={order.status} />
                    </td>
                    <td>{formatDateTime(order.createdAt)}</td>
                    <td className="admin-actions-td">
                      <div className="admin-action-group">
                        <select
                          className="admin-status-select"
                          value={order.status}
                          disabled={isUpdatingStatus}
                          aria-label={`Update status for order ${orderId}`}
                          onChange={(event) =>
                            handleStatusChange(orderId, event.target.value as OrderStatus)
                          }
                        >
                          {ORDER_STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {getOrderStatusLabel(status)}
                            </option>
                          ))}
                        </select>
                        {isUpdatingThisOrder && (
                          <span className="admin-spinner" aria-label="Updating" />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="admin-empty-state admin-order-feedback">
                  <strong>{searchTerm ? "No matching orders" : "No orders found"}</strong>
                  <span>
                    {searchTerm
                      ? "Try a different search term."
                      : "Orders will appear here when customers place them."}
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminOrders;
