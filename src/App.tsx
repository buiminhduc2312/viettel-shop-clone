import { Suspense, lazy, useEffect } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";

import Footer from "./components/Footer";
import Header from "./components/Header";
import LoadingScreen from "./components/LoadingScreen";
import Navigation from "./components/Navigation";
import ProtectedRoute from "./components/ProtectedRoute";
import { LoadingProvider, useLoading } from "./contexts/LoadingContext";
import "./App.css";

const Home = lazy(() => import("./pages/Home"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const Register = lazy(() => import("./pages/Register"));
const Login = lazy(() => import("./pages/Login"));
const AdminLayout = lazy(() => import("./pages/AdminLayout"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminProduct = lazy(() => import("./pages/Admin"));
const AdminOrders = lazy(() => import("./pages/AdminOrders"));
const AdminProductForm = lazy(() => import("./pages/AdminProductForm"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const ProductsPage = lazy(() => import("./pages/Products"));
const Cart = lazy(() => import("./pages/Cart"));
const Profile = lazy(() => import("./pages/Profile"));
const Orders = lazy(() => import("./pages/Orders"));
const OrderDetail = lazy(() => import("./pages/OrderDetail"));
const Wishlist = lazy(() => import("./pages/Wishlist"));

const AppContent = () => {
  const { loading } = useLoading();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.startsWith("/admin")) {
      localStorage.setItem("lastAdminRoute", location.pathname);
    }
  }, [location.pathname]);

  return (
    <div className="app-container">
      {loading && <LoadingScreen text="Đang xử lý hệ thống..." isGlobal={true} />}

      <Header />
      <Navigation />

      <main className="main-content">
        <Suspense fallback={<LoadingScreen text="Đang tải giao diện..." isGlobal={false} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="products" element={<AdminProduct />} />
              <Route path="products/new" element={<AdminProductForm mode="create" />} />
              <Route path="products/edit/:id" element={<AdminProductForm mode="edit" />} />
              <Route path="orders" element={<AdminOrders />} />
            </Route>
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/:id"
              element={
                <ProtectedRoute>
                  <OrderDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/wishlist"
              element={
                <ProtectedRoute>
                  <Wishlist />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <button className="floating-contact">
        <Phone size={20} /> Tư vấn mua hàng 1800 8123
      </button>
    </div>
  );
};

function App() {
  return (
    <LoadingProvider>
      <AppContent />
    </LoadingProvider>
  );
}

export default App;
