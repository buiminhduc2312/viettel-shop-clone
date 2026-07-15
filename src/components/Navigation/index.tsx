import { Smartphone, Laptop, Tablet, Watch, Headphones } from "lucide-react";
import { useNavigate } from "react-router-dom";

import "./Navigation.css";
import { getCategoryLabel } from "../../utils/categoryLabel";

const categories = [
  { icon: Smartphone, slug: "dien-thoai" },
  { icon: Laptop, slug: "laptop" },
  { icon: Tablet, slug: "may-tinh-bang" },
  { icon: Watch, slug: "dong-ho-thong-minh" },
  { icon: Headphones, slug: "phu-kien" },
] as const;

const Navigation = () => {
  const navigate = useNavigate();

  return (
    <nav className="nav-container">
      <div className="nav-wrapper">
        {categories.map(({ icon: Icon, slug }) => (
          <button
            key={slug}
            type="button"
            onClick={() => navigate(`/products?category=${slug}`)}
            className="nav-item nav-item-bold"
            style={{
              background: "transparent",
              border: "none",
              padding: 0,
              font: "inherit",
            }}
          >
            <Icon size={18} /> {getCategoryLabel(slug)}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
