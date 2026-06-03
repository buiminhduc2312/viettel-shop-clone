import { Smartphone, Laptop, Tablet, Watch, Headphones } from "lucide-react";
import "./Navigation.css";

const Navigation = () => {
  // Smooth Scroll
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="nav-container">
      <div className="nav-wrapper">
        {/* Nút Điện thoại */}
        <div
          onClick={() => scrollToSection("section-dienthoai")}
          className="nav-item nav-item-bold"
        >
          <Smartphone size={18} /> Điện thoại
        </div>

        {/* Nút Laptop */}
        <div onClick={() => scrollToSection("section-laptop")} className="nav-item nav-item-bold">
          <Laptop size={18} /> Laptop
        </div>

        {/* Nút Máy tính bảng */}
        <div
          onClick={() => scrollToSection("section-maytinhbang")}
          className="nav-item nav-item-bold"
        >
          <Tablet size={18} /> Máy tính bảng
        </div>

        {/* Các danh mục khác */}
        <div className="nav-item">
          <Watch size={18} /> Đồng hồ thông minh
        </div>
        <div className="nav-item">
          <Headphones size={18} /> Phụ kiện
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
