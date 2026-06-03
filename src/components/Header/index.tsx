import { useState } from 'react';
import { Search, ShoppingCart, User, MapPin, ChevronDown, X } from 'lucide-react';
import './Header.css';

const Header = ({ 
  cartCount, 
  cartItems, 
  searchTerm, 
  onSearchChange,
  onNavigate,
  onGoHome 
}: { 
  cartCount: number, 
  cartItems: any[],
  searchTerm: string,
  onSearchChange: (value: string) => void,
  onNavigate: () => void,
  onGoHome: () => void 
}) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        
        {/* 2. Gắn sự kiện click vào Logo */}
        <div className="header-logo" onClick={onGoHome} title="Về trang chủ">
          viettel <span>store</span>
        </div>

        {/* Ô Tìm kiếm */}
        <div className="header-search">
          <input 
            type="text" 
            placeholder="Bạn cần tìm sản phẩm nào..." 
            className="search-input" 
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Search className="search-icon" size={18} />
        </div>

        {/* Các nút hành động bên phải */}
        <div className="header-actions">
          
          <div className="location-box">
            <MapPin size={20} />
            <div className="location-text">
              <div className="location-small">Xem giá, tồn kho tại:</div>
              <div className="location-bold">Toàn Quốc <ChevronDown size={14}/></div>
            </div>
          </div>
          
          {/* NÚT GIỎ HÀNG */}
          <div className="icon-btn" onClick={() => setIsCartOpen(!isCartOpen)}>
            <div className="cart-icon-wrapper">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </div>
            <span className="icon-text">Giỏ hàng</span>

            {/* DROPDOWN GIỎ HÀNG */}
            {isCartOpen && (
              <div className="cart-dropdown" onClick={(e) => e.stopPropagation()}>
                
                <div className="cart-dropdown-header">
                  Giỏ hàng của bạn ({cartCount})
                  <X size={18} className="close-btn" onClick={(e) => { e.stopPropagation(); setIsCartOpen(false); }} />
                </div>
                
                <div className="cart-list">
                  {cartItems.length === 0 ? (
                    <div className="cart-empty">
                      <ShoppingCart size={40} color="#d1d5db" style={{ marginBottom: '8px' }} />
                      Chưa có sản phẩm nào
                    </div>
                  ) : (
                    cartItems.map((item, index) => (
                      <div key={index} className="cart-item">
                        <img src={item.product.image} className="cart-img" alt={item.product.name} />
                        <div className="cart-info">
                          <div className="cart-name">{item.product.name}</div>
                          <div className="cart-price">{item.product.price}</div>
                          <div className="cart-qty">Số lượng: {item.quantity}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {cartItems.length > 0 && (
                  <div className="cart-dropdown-footer">
                    <button className="checkout-btn">
                      Xem chi tiết giỏ hàng
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* NÚT ĐĂNG KÝ */}
          <div className="icon-btn" onClick={onNavigate}>
            <User size={20} />
            <span className="icon-text">Đăng ký</span>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;