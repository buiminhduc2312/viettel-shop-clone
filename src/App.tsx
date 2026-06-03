import { useState } from 'react';
import { ChevronDown, Filter, Phone, Search } from 'lucide-react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import ProductCard from './components/ProductCard';
import HeroSlider from './components/HeroSlider';
import Footer from './components/Footer';
import Register from './components/Register'; 
import Login from './components/Login'; 
import ForgotPassword from './components/ForgotPassword'; 


import { mockProducts, mockLaptops, mockTablets, mockSmartwatches } from './data/products'; 
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState('home'); 

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (product: any) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId: number) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item =>
          item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prev.filter(item => item.product.id !== productId);
    });
  };

  
  const filteredPhones = mockProducts.filter((p) => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredLaptops = mockLaptops.filter((l) => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredTablets = mockTablets.filter((t) => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSmartwatches = mockSmartwatches.filter((w) => 
    w.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header 
        cartCount={cartCount} 
        cartItems={cartItems} 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onNavigate={() => setCurrentPage('register')} 
        onGoHome={() => setCurrentPage('home')} 
      />
      
      <Navigation />

      <main className="main-content">
        
        {currentPage === 'home' && (
          <>
            {searchTerm === '' && <HeroSlider />}

            <div className="filter-section">
              <div className="filter-title">Lọc theo</div>
              <div className="filter-buttons">
                <button className="btn-filter"><Filter size={14} /> Bộ lọc</button>
                <button className="btn-filter">Hãng sản xuất <ChevronDown size={14} /></button>
              </div>
            </div>

            {filteredPhones.length > 0 && (
              <>
                <h2 id="section-dienthoai" className="section-title">Điện thoại nổi bật</h2>
                <div className="product-grid">
                  {filteredPhones.map((p) => (
                    <ProductCard key={p.id} product={p} onAddToCart={() => handleAddToCart(p)} onRemoveFromCart={() => handleRemoveFromCart(p.id)} />
                  ))}
                </div>
              </>
            )}

            {filteredLaptops.length > 0 && (
              <>
                <h2 id="section-laptop" className="section-title">Laptop bán chạy</h2>
                <div className="product-grid">
                  {filteredLaptops.map((l) => (
                    <ProductCard key={l.id} product={l} onAddToCart={() => handleAddToCart(l)} onRemoveFromCart={() => handleRemoveFromCart(l.id)} />
                  ))}
                </div>
              </>
            )}

            {filteredTablets.length > 0 && (
              <>
                <h2 id="section-maytinhbang" className="section-title">Máy tính bảng</h2>
                <div className="product-grid">
                  {filteredTablets.map((t) => (
                    <ProductCard key={t.id} product={t} onAddToCart={() => handleAddToCart(t)} onRemoveFromCart={() => handleRemoveFromCart(t.id)} />
                  ))}
                </div>
              </>
            )}

           
            {filteredSmartwatches.length > 0 && (
              <>
                <h2 id="section-smartwatch" className="section-title">Đồng hồ thông minh</h2>
                <div className="product-grid last">
                  {filteredSmartwatches.map((w) => (
                    <ProductCard key={w.id} product={w} onAddToCart={() => handleAddToCart(w)} onRemoveFromCart={() => handleRemoveFromCart(w.id)} />
                  ))}
                </div>
              </>
            )}

         
            {filteredPhones.length === 0 && filteredLaptops.length === 0 && filteredTablets.length === 0 && filteredSmartwatches.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 0', color: '#6b7280' }}>
                <Search size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'white' }}>Không tìm thấy sản phẩm nào</h3>
              </div>
            )}
          </>

          
        )}

        {currentPage === 'register' && (
          <Register 
            onBack={() => setCurrentPage('home')} 
            onGoToLogin={() => setCurrentPage('login')} 
          />
        )}

        {currentPage === 'login' && (
          <Login 
            onBack={() => setCurrentPage('home')} 
            onGoToRegister={() => setCurrentPage('register')} 
            onGoToForgotPassword={() => setCurrentPage('forgot-password')} 
          />
        )}

        {currentPage === 'forgot-password' && (
          <ForgotPassword 
            onGoToLogin={() => setCurrentPage('login')} 
          />
        )}

      </main>

      <Footer />

      <button className="floating-contact">
        <Phone size={20} /> Tư vấn mua hàng 1800 8123
      </button>
    </div>
  );
}

export default App;