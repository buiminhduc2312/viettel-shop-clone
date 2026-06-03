import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './HeroSlider.css';

const slideImages = [
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&q=80",
  "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1200&q=80",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80",
  "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=1200&q=80"
];

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slider-container">
      <div 
        className="slider-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slideImages.map((src, index) => (
          <img key={index} src={src} className="slide-img" alt="banner" />
        ))}
      </div>
      
      <button onClick={() => setCurrentIndex(currentIndex === 0 ? slideImages.length - 1 : currentIndex - 1)} className="slider-nav-btn btn-prev">
        <ChevronLeft size={24} />
      </button>
      <button onClick={() => setCurrentIndex((currentIndex + 1) % slideImages.length)} className="slider-nav-btn btn-next">
        <ChevronRight size={24} />
      </button>

      <div className="slider-dots">
        {slideImages.map((_, index) => (
          <div 
            key={index} 
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;