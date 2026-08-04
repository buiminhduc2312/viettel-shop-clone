import type { MouseEvent } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAddWishlist, useRemoveWishlist, useWishlist } from "../../../hooks/useWishlist";
import type { Product } from "../../../types/product";
import { getAccessToken } from "../../../utils/authSession";
import { getAvailableStock } from "../../../utils/availableStock";
import { getCategoryLabel } from "../../../utils/categoryLabel";
import { getStockLabel, getStockLevel } from "../../../utils/stockStatus";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const navigate = useNavigate();
  const availableStock = getAvailableStock(product);
  const stockLevel = getStockLevel(availableStock);
  const isOutOfStock = stockLevel === "out-of-stock";
  const { data: wishlistData } = useWishlist();
  const { mutate: addWishlist, isPending: isAddingWishlist } = useAddWishlist();
  const { mutate: removeWishlist, isPending: isRemovingWishlist } = useRemoveWishlist();
  const isWishlistPending = isAddingWishlist || isRemovingWishlist;
  const isWishlisted = Boolean(
    wishlistData?.data?.some((item) => String((item.productId as any)?._id ?? item.productId) === String(product.id))
  );

  const handleWishlistToggle = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    if (!getAccessToken()) {
      navigate("/login");
      return;
    }

    if (isWishlistPending) {
      return;
    }

    if (isWishlisted) {
      removeWishlist(String(product.id));
    } else {
      addWishlist(String(product.id));
    }
  };

  return (
    <article className="product-card-v2" onClick={() => navigate(`/product/${product.id}`)}>
      <div className="product-card-v2-image-container">
        <button
          type="button"
          className={`product-card-v2-wishlist ${isWishlisted ? "active" : ""}`}
          onClick={handleWishlistToggle}
          disabled={isWishlistPending}
          aria-label={isWishlisted ? "Bỏ khỏi yêu thích" : "Thêm vào yêu thích"}
        >
          <Heart size={18} fill="currentColor" />
        </button>
        <img
          src={product.image || "https://via.placeholder.com/200"}
          alt={product.name}
          className="product-card-v2-image"
        />
        {product.discount && <span className="product-card-v2-badge">{product.discount}</span>}
      </div>

      <div className="product-card-v2-body">
        <h3 className="product-card-v2-title">{product.name}</h3>
        <div className="product-card-v2-prices">
          <span className="product-card-v2-price">{product.price}</span>
          {product.oldPrice && <span className="product-card-v2-old-price">{product.oldPrice}</span>}
        </div>
        <p className="product-card-v2-meta">{product.brand || getCategoryLabel(product.category)}</p>
        {/* Product card must use the same remaining-stock calculation as detail and cart actions. */}
        <span className={`product-card-v2-stock ${stockLevel}`}>{getStockLabel(availableStock)}</span>

        {onAddToCart && (
          <button
            type="button"
            className="product-card-v2-action"
            disabled={isOutOfStock}
            onClick={(event) => {
              event.stopPropagation();
              if (isOutOfStock) {
                return;
              }
              onAddToCart(product);
            }}
          >
            <ShoppingCart size={16} /> {isOutOfStock ? "Hết hàng" : "Thêm vào giỏ"}
          </button>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
