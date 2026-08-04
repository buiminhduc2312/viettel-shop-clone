interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

const ProductSearch = ({ value, onChange, onSubmit }: ProductSearchProps) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", position: "relative" }}>
      <label htmlFor="product-search" style={{ fontWeight: 700, color: "#1f2937" }}>
        Tìm kiếm sản phẩm
      </label>
      <input
        id="product-search"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            onSubmit();
          }
        }}
        placeholder="Ví dụ: iPhone, MacBook, Garmin..."
        style={{
          borderRadius: "12px",
          border: "1px solid #d0d7e2",
          padding: "12px 14px",
          fontSize: "15px",
        }}
      />
    </div>
  );
};

export default ProductSearch;
