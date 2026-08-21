import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import HeroSlider from "../../components/HeroSlider";
import LoadingScreen from "../../components/LoadingScreen";
import ProductGrid from "../../components/Product/ProductGrid/ProductGrid";
import { DEFAULT_PRODUCT_LIMIT } from "../../constants/product";
import { useCart } from "../../contexts/CartContext";
import { useProducts } from "../../hooks/products/useProducts";
import type { Product } from "../../types/product";
import { getCategoryLabel } from "../../utils/categoryLabel";

type FeaturedSection = {
  slug: string;
  title: string;
};

const featuredSections: FeaturedSection[] = [
  { slug: "dien-thoai", title: "Điện thoại nổi bật" },
  { slug: "laptop", title: "Laptop nổi bật" },
  { slug: "may-tinh-bang", title: "Máy tính bảng nổi bật" },
  { slug: "dong-ho-thong-minh", title: "Đồng hồ thông minh" },
  { slug: "phu-kien", title: "Phụ kiện" },
];

const groupProductsByCategory = (items: Product[]) =>
  items.reduce<Record<string, Product[]>>((accumulator, product) => {
    const category = product.category || "";

    if (!accumulator[category]) {
      accumulator[category] = [];
    }

    if (accumulator[category].some((item) => String(item.id) === String(product.id))) {
      return accumulator;
    }

    accumulator[category].push(product);
    return accumulator;
  }, {});

const Home = () => {
  const navigate = useNavigate();
  const { handleAddToCart } = useCart();
  const { data, isLoading, isFetching } = useProducts({
    page: 1,
    limit: DEFAULT_PRODUCT_LIMIT * 10,
  });

  const groupedProducts = useMemo(() => groupProductsByCategory(data?.items ?? []), [data?.items]);

  return (
    <main className="main-content">
      <HeroSlider />

      <div
        className="content-wrapper"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "32px",
          paddingBottom: "40px",
        }}
      >
        {isLoading ? (
          <LoadingScreen text="Đang tải sản phẩm nổi bật..." />
        ) : (
          <>
            {isFetching && (
              <div style={{ color: "#64748b", fontSize: "14px" }}>Đang cập nhật sản phẩm...</div>
            )}

            {featuredSections.map(({ slug, title }) => {
              const sectionProducts = (groupedProducts[slug] ?? []).slice(0, 4);

              if (sectionProducts.length === 0) {
                return null;
              }

              return (
                <section
                  key={slug}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "16px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <p style={{ margin: 0, color: "#e9dcdf", fontWeight: 700 }}>
                        {getCategoryLabel(slug)}
                      </p>
                      <h2 style={{ margin: 0, color: "#e8eff9" }}>{title}</h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(`/products?category=${slug}`)}
                      style={{
                        minWidth: "128px",
                        height: "40px",
                        borderRadius: "999px",
                        border: "1px solid #3915ef",
                        background: "#ffffff",
                        color: "#2014aa",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Xem tất cả
                    </button>
                  </div>

                  <ProductGrid products={sectionProducts} onAddToCart={handleAddToCart} />
                </section>
              );
            })}
          </>
        )}
      </div>
    </main>
  );
};

export default Home;
