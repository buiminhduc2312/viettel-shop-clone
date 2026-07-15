import {
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CheckCircle,
  DollarSign,
  Heart,
  MessageSquare,
  Package,
  ShoppingBag,
  Star,
  Users,
} from "lucide-react";

import LoadingScreen from "../../components/LoadingScreen";
import { useStatisticsOverview } from "../../hooks/useStatisticsOverview";
import { useTopRatedProducts } from "../../hooks/useTopRatedProducts";
import { useTopWishlistProducts } from "../../hooks/useTopWishlistProducts";
import "../Admin/Admin.css";

const formatCurrency = (amount: number) => `${Number(amount || 0).toLocaleString("vi-VN")} ₫`;
const formatCount = (value: number) => Number(value || 0).toLocaleString("vi-VN");

const getShortName = (name: string) => (name.length > 18 ? `${name.slice(0, 18)}...` : name);

const AdminDashboard = () => {
  const {
    data: overview,
    isLoading: isOverviewLoading,
    isError: isOverviewError,
  } = useStatisticsOverview();
  const {
    data: topRatedProducts = [],
    isLoading: isTopRatedLoading,
    isError: isTopRatedError,
  } = useTopRatedProducts();
  const {
    data: topWishlistProducts = [],
    isLoading: isTopWishlistLoading,
    isError: isTopWishlistError,
  } = useTopWishlistProducts();

  const isLoading = isOverviewLoading || isTopRatedLoading || isTopWishlistLoading;
  const hasOverviewData = Boolean(overview);
  const hasTopRatedData = topRatedProducts.length > 0;
  const hasTopWishlistData = topWishlistProducts.length > 0;

  const summaryCards = [
    {
      label: "Total Products",
      value: formatCount(overview?.totalProducts ?? 0),
      icon: Package,
    },
    {
      label: "Total Users",
      value: formatCount(overview?.totalUsers ?? 0),
      icon: Users,
    },
    {
      label: "Total Orders",
      value: formatCount(overview?.totalOrders ?? 0),
      icon: ShoppingBag,
    },
    {
      label: "Total Reviews",
      value: formatCount(overview?.totalReviews ?? 0),
      icon: MessageSquare,
    },
    {
      label: "Total Revenue",
      value: formatCurrency(overview?.totalRevenue ?? 0),
      icon: DollarSign,
    },
    {
      label: "Completed Orders",
      value: formatCount(overview?.completedOrders ?? 0),
      icon: CheckCircle,
    },
  ];

  const topRatedChartData = topRatedProducts.map((product) => ({
    name: getShortName(product.name || "Product"),
    averageRating: Number(product.averageRating || 0),
  }));

  const topWishlistChartData = topWishlistProducts.map((product) => ({
    name: getShortName(product.name || "Product"),
    wishlistCount: Number(product.wishlistCount || 0),
  }));

  const revenueChartData = [
    {
      name: "Revenue",
      totalRevenue: Number(overview?.totalRevenue ?? 0),
    },
  ];

  const ordersChartData = [
    {
      name: "Total Orders",
      orders: Number(overview?.totalOrders ?? 0),
    },
    {
      name: "Completed",
      orders: Number(overview?.completedOrders ?? 0),
    },
  ];

  const reviewsChartData = [
    {
      name: "Reviews",
      totalReviews: Number(overview?.totalReviews ?? 0),
    },
  ];

  return (
    <>
      <div className="admin-page-title">
        <h3>Dashboard</h3>
      </div>

      {isLoading ? (
          <LoadingScreen text="Dang tai thong ke..." isGlobal={false} />
        ) : isOverviewError || isTopRatedError || isTopWishlistError ? (
          <div className="admin-empty-state admin-dashboard-empty">No statistics available.</div>
        ) : (
          <>
            <div className="admin-summary-grid">
              {summaryCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div className="admin-summary-card" key={card.label}>
                    <div className="admin-summary-icon">
                      <Icon size={22} />
                    </div>
                    <div>
                      <p>{card.label}</p>
                      <strong>{card.value}</strong>
                    </div>
                  </div>
                );
              })}
            </div>

            {hasOverviewData && (
              <div className="admin-overview-chart-grid">
                <section className="admin-overview-chart-card">
                  <div className="admin-section-header">
                    <h3>Revenue</h3>
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={revenueChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#ccc" />
                      <YAxis stroke="#ccc" tickFormatter={(value) => Number(value).toLocaleString("vi-VN")} />
                      <Tooltip
                        formatter={(value) => formatCurrency(Number(value))}
                        contentStyle={{ backgroundColor: "#242424", border: "1px solid #444", color: "#fff" }}
                      />
                      <Bar dataKey="totalRevenue" fill="#ee0033" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </section>

                <section className="admin-overview-chart-card">
                  <div className="admin-section-header">
                    <h3>Orders</h3>
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={ordersChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#ccc" />
                      <YAxis stroke="#ccc" allowDecimals={false} />
                      <Tooltip
                        formatter={(value) => formatCount(Number(value))}
                        contentStyle={{ backgroundColor: "#242424", border: "1px solid #444", color: "#fff" }}
                      />
                      <Bar dataKey="orders" fill="#28a745" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </section>

                <section className="admin-overview-chart-card">
                  <div className="admin-section-header">
                    <h3>Reviews</h3>
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={reviewsChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#ccc" />
                      <YAxis stroke="#ccc" allowDecimals={false} />
                      <Tooltip
                        formatter={(value) => formatCount(Number(value))}
                        contentStyle={{ backgroundColor: "#242424", border: "1px solid #444", color: "#fff" }}
                      />
                      <Bar dataKey="totalReviews" fill="#007bff" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </section>
              </div>
            )}

            {!hasOverviewData && !hasTopRatedData && !hasTopWishlistData ? (
              <div className="admin-empty-state admin-dashboard-empty">No statistics available.</div>
            ) : (
              <div className="admin-dashboard-grid">
                <section className="admin-dashboard-section">
                  <div className="admin-section-header">
                    <h3>
                      <Star size={20} /> Top Rated Products
                    </h3>
                  </div>

                  {hasTopRatedData ? (
                    <>
                      <div className="admin-chart-box">
                        <ResponsiveContainer width="100%" height={280}>
                          <BarChart data={topRatedChartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                            <XAxis dataKey="name" stroke="#ccc" tick={{ fontSize: 12 }} interval={0} />
                            <YAxis stroke="#ccc" domain={[0, 5]} />
                            <Tooltip
                              contentStyle={{ backgroundColor: "#242424", border: "1px solid #444", color: "#fff" }}
                            />
                            <Bar dataKey="averageRating" fill="#ee0033" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="admin-table-container">
                        <table className="admin-table admin-statistics-table">
                          <thead>
                            <tr>
                              <th>Image</th>
                              <th>Product Name</th>
                              <th>Average Rating</th>
                              <th>Total Reviews</th>
                            </tr>
                          </thead>
                          <tbody>
                            {topRatedProducts.map((product) => (
                              <tr key={product._id}>
                                <td>
                                  <img
                                    src={product.image || "https://via.placeholder.com/50"}
                                    alt={product.name}
                                    className="admin-product-img"
                                  />
                                </td>
                                <td className="admin-product-name">
                                  <span className="admin-product-name-text">{product.name || "Product"}</span>
                                </td>
                                <td className="admin-product-price">{Number(product.averageRating || 0).toFixed(1)}</td>
                                <td>{formatCount(product.totalReviews)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  ) : (
                    <div className="admin-empty-state">No statistics available.</div>
                  )}
                </section>

                <section className="admin-dashboard-section">
                  <div className="admin-section-header">
                    <h3>
                      <Heart size={20} /> Top Wishlist Products
                    </h3>
                  </div>

                  {hasTopWishlistData ? (
                    <>
                      <div className="admin-chart-box">
                        <ResponsiveContainer width="100%" height={280}>
                          <BarChart data={topWishlistChartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                            <XAxis dataKey="name" stroke="#ccc" tick={{ fontSize: 12 }} interval={0} />
                            <YAxis stroke="#ccc" allowDecimals={false} />
                            <Tooltip
                              contentStyle={{ backgroundColor: "#242424", border: "1px solid #444", color: "#fff" }}
                            />
                            <Bar dataKey="wishlistCount" fill="#28a745" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="admin-table-container">
                        <table className="admin-table admin-statistics-table">
                          <thead>
                            <tr>
                              <th>Image</th>
                              <th>Product Name</th>
                              <th>Wishlist Count</th>
                            </tr>
                          </thead>
                          <tbody>
                            {topWishlistProducts.map((product) => (
                              <tr key={product._id}>
                                <td>
                                  <img
                                    src={product.image || "https://via.placeholder.com/50"}
                                    alt={product.name}
                                    className="admin-product-img"
                                  />
                                </td>
                                <td className="admin-product-name">
                                  <span className="admin-product-name-text">{product.name || "Product"}</span>
                                </td>
                                <td className="admin-product-price">{formatCount(product.wishlistCount)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  ) : (
                    <div className="admin-empty-state">No statistics available.</div>
                  )}
                </section>
              </div>
            )}
          </>
      )}
    </>
  );
};

export default AdminDashboard;
