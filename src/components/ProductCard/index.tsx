import { Plus, Minus } from 'lucide-react';
import './ProductCard.css';

interface Product {
  id: number;
  name: string;
  price: string;
  oldPrice: string;
  image: string;
  discount: string;
  promoText: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
  onRemoveFromCart: () => void;
}

const ProductCard = ({ product, onAddToCart, onRemoveFromCart }: ProductCardProps) => {
  return (
    <div className="product-card">
      <div className="discount-badge">{product.discount}</div>

      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>

      <h3 className="product-name">{product.name}</h3>
      
      <div className="price-container">
        <span className="current-price">{product.price}</span>
        <span className="old-price">{product.oldPrice}</span>
      </div>

      <div className="card-actions">
        <button 
          onClick={(e) => { e.stopPropagation(); onRemoveFromCart(); }}
          className="btn-card btn-remove"
        >
          <Minus size={16} className="btn-icon" /> <span>Xóa</span>
        </button>

        <button 
          onClick={(e) => { e.stopPropagation(); onAddToCart(); }}
          className="btn-card btn-add"
        >
          <Plus size={16} className="btn-icon" /> <span>Thêm</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;