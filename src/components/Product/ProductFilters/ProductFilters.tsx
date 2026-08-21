import {
  PRODUCT_BRANDS,
  PRODUCT_CATEGORIES,
  PRODUCT_PRICE_RANGES,
  PRODUCT_STOCK_OPTIONS,
} from "../../../constants/product";

interface ProductFiltersProps {
  category: string;
  onCategoryChange: (value: string) => void;
  brand: string;
  onBrandChange: (value: string) => void;
  priceRange: string;
  onPriceRangeChange: (value: string) => void;
  stock: "" | "in" | "out";
  onStockChange: (value: "" | "in" | "out") => void;
}

const ProductFilters = ({
  category,
  onCategoryChange,
  brand,
  onBrandChange,
  priceRange,
  onPriceRangeChange,
  stock,
  onStockChange,
}: ProductFiltersProps) => {
  const filterBaseStyle: React.CSSProperties = {
    borderRadius: "12px",
    border: "1px solid #d0d7e2",
    padding: "12px 14px",
    fontSize: "15px",
    backgroundColor: "#000000",
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "14px",
      }}
    >
      <select
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
        style={filterBaseStyle}
      >
        {PRODUCT_CATEGORIES.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <select
        value={brand}
        onChange={(event) => onBrandChange(event.target.value)}
        style={filterBaseStyle}
      >
        {PRODUCT_BRANDS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <select
        value={priceRange}
        onChange={(event) => onPriceRangeChange(event.target.value)}
        style={filterBaseStyle}
      >
        {PRODUCT_PRICE_RANGES.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <select
        value={stock}
        onChange={(event) => onStockChange(event.target.value as "" | "in" | "out")}
        style={filterBaseStyle}
      >
        {PRODUCT_STOCK_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProductFilters;
