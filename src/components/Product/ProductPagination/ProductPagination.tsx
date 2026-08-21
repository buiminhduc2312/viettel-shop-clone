import "./ProductPagination.css";
interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPrevious: () => void;
  onNext: () => void;
}

type PaginationItem = number | "...";

const generatePagination = (currentPage: number, totalPages: number): PaginationItem[] => {
  if (totalPages <= 0) {
    return [];
  }

  const normalizedCurrentPage = Math.min(Math.max(currentPage, 1), totalPages);
  const candidatePages = [
    1,
    normalizedCurrentPage - 1,
    normalizedCurrentPage,
    normalizedCurrentPage + 1,
    totalPages,
  ];

  if (normalizedCurrentPage === 1) {
    candidatePages.push(3);
  }

  if (normalizedCurrentPage === totalPages) {
    candidatePages.push(totalPages - 2);
  }

  const visiblePages = Array.from(
    new Set(candidatePages.filter((page) => page >= 1 && page <= totalPages))
  ).sort((a, b) => a - b);

  const items: PaginationItem[] = [];

  visiblePages.forEach((page, index) => {
    const previousPage = visiblePages[index - 1];

    if (previousPage !== undefined && page - previousPage > 1) {
      items.push("...");
    }

    items.push(page);
  });

  return items;
};

const ProductPagination = ({
  currentPage,
  totalPages,
  onPageChange,
  onPrevious,
  onNext,
}: ProductPaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  const items = generatePagination(currentPage, totalPages);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px",
        width: "100%",
      }}
    >
      {/* ẩn nút < ở trang đầu */}
      {currentPage > 1 && (
        <button
          type="button"
          onClick={onPrevious}
          aria-label="Trang trước"
          style={{
            minWidth: "44px",
            height: "40px",
            borderRadius: "8px",
            border: "1px solid #d0d7e2",
            background: "#ffffff",
            color: "#1f2937",
            fontWeight: 700,
            padding: "0 12px",
            cursor: "pointer",
          }}
        >
          &lt;
        </button>
      )}

      {items.map((item, index) =>
        item === "..." ? (
          <span
            key={`ellipsis-${index}`}
            style={{
              minWidth: "24px",
              textAlign: "center",
              color: "#64748b",
              fontWeight: 700,
            }}
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={item === currentPage ? "page" : undefined}
            style={{
              background: item === currentPage ? "#2800ee" : "#ffffff",
              color: item === currentPage ? "#ffffff" : "#1f2937",
              border: "1px solid #d0d7e2",
              borderRadius: "8px",
              minWidth: "40px",
              height: "40px",
              fontWeight: 700,
              padding: "0 12px",
              cursor: "pointer",
            }}
          >
            {item}
          </button>
        )
      )}

      {/* ẩn nút > ở trang cuối cùng*/}
      {currentPage < totalPages && (
        <button
          type="button"
          onClick={onNext}
          disabled={currentPage === totalPages}
          aria-label="Trang sau"
          style={{
            minWidth: "44px",
            height: "40px",
            borderRadius: "8px",
            border: "1px solid #d0d7e2",
            background: "#ffffff",
            color: "#1f2937",
            fontWeight: 700,
            padding: "0 12px",
          }}
        >
          &gt;
        </button>
      )}
    </div>
  );
};

export default ProductPagination;
