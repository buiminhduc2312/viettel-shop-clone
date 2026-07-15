import { useEffect, useRef } from "react";

interface ProductSearchSuggestion {
  value: string;
  segments?: Array<{
    text: string;
    isMatch: boolean;
  }>;
}

interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  suggestions?: ProductSearchSuggestion[];
  isSuggestionsOpen?: boolean;
  onSuggestionSelect: (value: string) => void;
  onSuggestionsClose: () => void;
  onFocus?: () => void;
}

const ProductSearch = ({
  value,
  onChange,
  onSubmit,
  suggestions = [],
  isSuggestionsOpen = false,
  onSuggestionSelect,
  onSuggestionsClose,
  onFocus,
}: ProductSearchProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isSuggestionsOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        onSuggestionsClose();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isSuggestionsOpen, onSuggestionsClose]);

  return (
    <div ref={containerRef} style={{ display: "flex", flexDirection: "column", gap: "10px", position: "relative" }}>
      <label htmlFor="product-search" style={{ fontWeight: 700, color: "#1f2937" }}>
        Tìm kiếm sản phẩm
      </label>
      <input
        id="product-search"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            onSubmit();
            onSuggestionsClose();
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
      {isSuggestionsOpen && suggestions.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            marginTop: "6px",
            background: "#ffffff",
            border: "1px solid #d0d7e2",
            borderRadius: "12px",
            boxShadow: "0 16px 30px rgba(15, 23, 42, 0.12)",
            overflow: "hidden",
            zIndex: 10,
          }}
        >
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.value}
              type="button"
              onClick={() => {
                onSuggestionSelect(suggestion.value);
                onSuggestionsClose();
              }}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "12px 14px",
                border: "none",
                background: "#ffffff",
                cursor: "pointer",
                fontSize: "14px",
                color: "#1f2937",
              }}
            >
              {suggestion.segments?.length
                ? suggestion.segments.map((segment, index) => (
                    <span
                      key={`${suggestion.value}-${index}-${segment.text}`}
                      style={segment.isMatch ? { color: "#ee0033", fontWeight: 700 } : undefined}
                    >
                      {segment.text}
                    </span>
                  ))
                : suggestion.value}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductSearch;
