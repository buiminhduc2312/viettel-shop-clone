import { Link } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import type { Product } from "../../types";
import "./ProductSection.css";

interface ProductSectionProps {
  id?: string;
  title: string;
  products: Product[];
}

const ProductSection = ({ id, title, products }: ProductSectionProps) => {
  const { handleAddToCart } = useCart();

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section id={id} className="product-section">
      <h2 className="product-section-title">{title}</h2>

      <div className="product-grid">
        {products.map((product, index) => (
          <div key={product.id || index} className="product-card">
            <Link to={`/product/${product.id}`} className="product-image-box">
              <img
                src={product.image || "https://via.placeholder.com/200"}
                alt={product.name}
                className="product-image"
              />
            </Link>

            <div className="product-info">
              <Link to={`/product/${product.id}`} className="product-name">
                {product.name}
              </Link>

              <div className="product-price">
                {product.price ? `${product.price.toLocaleString()} đ` : "Liên hệ"}
              </div>

              <button className="btn-add-to-cart" onClick={() => handleAddToCart(product)}>
                Thêm vào giỏ
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
