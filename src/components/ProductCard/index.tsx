import React from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import type { Product } from "../../types";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  // Khai báo chuẩn type cho 2 hàm nhận từ cha truyền xuống
  onAddToCart?: (e: React.MouseEvent) => void;
  onRemoveFromCart?: (e: React.MouseEvent) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const navigate = useNavigate();

  // Bấm vào card chuyển sang trang chi tiết
  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      <div className="product-image-container">
        <img
          src={product.image || "https://via.placeholder.com/200"}
          alt={product.name}
          className="product-image"
        />
        {product.discount && <span className="product-discount">-{product.discount}</span>}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price-container">
          <span className="product-price">{product.price}</span>
          {product.oldPrice && <span className="product-old-price">{product.oldPrice}</span>}
        </div>

        <div className="product-card-actions">
          {/* Nút bấm mua hàng (ngăn nổi bọt sự kiện để không bị nhảy trang khi bấm) */}
          {onAddToCart && (
            <button className="btn-add-to-cart" onClick={onAddToCart}>
              <ShoppingCart size={18} /> Thêm vào giỏ
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
