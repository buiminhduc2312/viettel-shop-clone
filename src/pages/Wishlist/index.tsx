import LoadingScreen from "../../components/LoadingScreen";
import ProductGrid from "../../components/Product/ProductGrid/ProductGrid";
import { useCart } from "../../contexts/CartContext";
import { useWishlist } from "../../hooks/useWishlist";
import type { ProductDocument } from "../../services/product/types";
import { normalizeProduct } from "../../services/product/productMapper";
import "./Wishlist.css";

const isProductDocument = (value: unknown): value is ProductDocument => 
  Boolean(value && typeof value === "object" && ("_id" in value || "id" in value));

const Wishlist = () => {
  const { data, isLoading, isError } = useWishlist();
  const { handleAddToCart } = useCart();
  const products = (data?.data ?? [])
    .map((item) => item.productId)
    .filter(isProductDocument)
    .map(normalizeProduct);

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <p>Danh sách yêu thích</p>
        <h1>San pham yeu thich</h1>
      </div>

      {isLoading ? (
        <LoadingScreen text="Dang tai wishlist..." />
      ) : isError ? (
        <div className="wishlist-empty">Khong the tai wishlist. Vui long thu lai.</div>
      ) : products.length === 0 ? (
        <div className="wishlist-empty">Chưa có sản phẩm nào trong danh sách yêu thích.</div>
      ) : (
        <ProductGrid products={products} onAddToCart={handleAddToCart} />
      )}
    </div>
  );
};

export default Wishlist;
