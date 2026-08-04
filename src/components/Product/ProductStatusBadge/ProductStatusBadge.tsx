interface ProductStatusBadgeProps {
  stock: number;
}

const ProductStatusBadge = ({ stock }: ProductStatusBadgeProps) => {
  const isAvailable = stock > 0;

  return (
    <span className={`admin-status-badge ${isAvailable ? "available" : "unavailable"}`}>
      {isAvailable ? "Available" : "Out of stock"}
    </span>
  );
};

export default ProductStatusBadge;
