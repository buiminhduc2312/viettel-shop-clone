import { useEffect, useMemo, useState } from "react";
import { Edit, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import ProductPagination from "../../components/Product/ProductPagination/ProductPagination";
import ProductStatusBadge from "../../components/Product/ProductStatusBadge/ProductStatusBadge";
import {
  DEFAULT_PRODUCT_LIMIT,
  DEFAULT_PRODUCT_PAGE,
  PRODUCT_BRANDS,
  PRODUCT_CATEGORIES,
  PRODUCT_STOCK_OPTIONS,
} from "../../constants/product";
import { useDeleteProduct } from "../../hooks/products/useProductMutations";
import { useProducts } from "../../hooks/products/useProducts";
import type { Product, ProductQueryParams } from "../../types/product";
import { getCategoryLabel } from "../../utils/categoryLabel";
import "./Admin.css";

type ProductSort = NonNullable<ProductQueryParams["sort"]>;

const SORT_OPTIONS: Array<{ value: ProductSort; label: string }> = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "priceAsc", label: "Price: Low to High" },
  { value: "priceDesc", label: "Price: High to Low" },
];

const formatCurrency = (value: number | string) =>
  `${Number(value || 0).toLocaleString("vi-VN")} ₫`;

const getProductName = (product: Product) => product.name || "Unnamed product";

const Admin = () => {
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState<"" | "in" | "out">("");
  const [sort, setSort] = useState<ProductSort>("newest");
  const [currentPage, setCurrentPage] = useState(DEFAULT_PRODUCT_PAGE);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const { mutateAsync: deleteProduct, isPending: isDeleting } = useDeleteProduct();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setCurrentPage(DEFAULT_PRODUCT_PAGE);
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [searchInput]);

  const queryParams = useMemo<ProductQueryParams>(
    () => ({
      search: search || undefined,
      category: category || undefined,
      brand: brand || undefined,
      stock: stock || undefined,
      page: currentPage,
      limit: DEFAULT_PRODUCT_LIMIT,
      sort,
    }),
    [brand, category, currentPage, search, sort, stock]
  );

  const { data, isLoading, isFetching, isError, refetch } = useProducts(queryParams);
  const products = useMemo(() => data?.items ?? [], [data?.items]);
  const displayProducts = useMemo(() => {
    return [...products].sort((first, second) => {
      if (sort === "priceAsc" || sort === "priceDesc") {
        const difference =
          Number(first.numericPrice ?? first.price) - Number(second.numericPrice ?? second.price);
        return sort === "priceAsc" ? difference : -difference;
      }

      const firstDate = new Date(first.createdAt || "").getTime();
      const secondDate = new Date(second.createdAt || "").getTime();
      return sort === "oldest" ? firstDate - secondDate : secondDate - firstDate;
    });
  }, [products, sort]);
  const pagination = data?.pagination;
  const totalPages = pagination?.totalPages ?? 1;

  const statistics = useMemo(
    () => ({
      total: pagination?.totalItems ?? products.length,
      available: products.filter((product) => (product.stock ?? 0) > 0).length,
      outOfStock: products.filter((product) => (product.stock ?? 0) <= 0).length,
      categories: new Set(products.map((product) => product.category).filter(Boolean)).size,
      brands: new Set(products.map((product) => product.brand).filter(Boolean)).size,
    }),
    [pagination?.totalItems, products]
  );

  const updateFilter = <T,>(setter: (value: T) => void, value: T) => {
    setter(value);
    setCurrentPage(DEFAULT_PRODUCT_PAGE);
  };

  const handleDelete = async () => {
    if (!productToDelete) return;

    try {
      await deleteProduct(String(productToDelete.id));
      setProductToDelete(null);
      if (displayProducts.length === 1 && currentPage > 1) {
        setCurrentPage((page) => page - 1);
      }
    } catch {
      // The modal remains open so the administrator can retry the deletion.
    }
  };

  return (
    <section className="admin-products-page">
      <div className="admin-page-title admin-products-title">
        <div>
          <h3>Products</h3>
          <p>Manage your catalog, inventory, and product availability.</p>
        </div>
        {isFetching && !isLoading && <span className="admin-refresh-indicator">Refreshing...</span>}
      </div>

      <div className="admin-product-statistics">
        <div className="admin-product-stat-card total">
          <span>Total Products</span>
          <strong>{statistics.total}</strong>
        </div>
        <div className="admin-product-stat-card available">
          <span>Available</span>
          <strong>{statistics.available}</strong>
        </div>
        <div className="admin-product-stat-card unavailable">
          <span>Out of Stock</span>
          <strong>{statistics.outOfStock}</strong>
        </div>
        <div className="admin-product-stat-card category">
          <span>Categories</span>
          <strong>{statistics.categories}</strong>
        </div>
        <div className="admin-product-stat-card brand">
          <span>Brands</span>
          <strong>{statistics.brands}</strong>
        </div>
      </div>

      <div className="admin-product-toolbar">
        <div className="admin-product-search-wrap">
          <span aria-hidden="true">⌕</span>
          <input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            type="search"
            placeholder="Search product name, brand, or category..."
            aria-label="Search products"
          />
        </div>
        <button
          onClick={() => navigate("/admin/products/new")}
          className="btn-add-product"
          type="button"
        >
          <Plus size={18} /> Add product
        </button>
      </div>

      <div className="admin-product-filters">
        <select
          value={category}
          onChange={(event) => updateFilter(setCategory, event.target.value)}
          aria-label="Filter by category"
        >
          {PRODUCT_CATEGORIES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={brand}
          onChange={(event) => updateFilter(setBrand, event.target.value)}
          aria-label="Filter by brand"
        >
          {PRODUCT_BRANDS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={stock}
          onChange={(event) => updateFilter(setStock, event.target.value as "" | "in" | "out")}
          aria-label="Filter by availability"
        >
          {PRODUCT_STOCK_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(event) => updateFilter(setSort, event.target.value as ProductSort)}
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="admin-table-container admin-products-table-container">
        <table className="admin-table admin-products-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Brand</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th className="admin-actions-td">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 6 }, (_, index) => (
                <tr className="admin-product-skeleton-row" key={index} aria-hidden="true">
                  {Array.from({ length: 8 }, (_, cellIndex) => (
                    <td key={cellIndex}>
                      <span className="admin-skeleton-line" />
                    </td>
                  ))}
                </tr>
              ))
            ) : isError ? (
              <tr>
                <td colSpan={8} className="admin-empty-state admin-product-feedback">
                  <strong>Unable to load products</strong>
                  <span>Please try again.</span>
                  <button className="admin-retry-button" type="button" onClick={() => refetch()}>
                    Retry
                  </button>
                </td>
              </tr>
            ) : displayProducts.length > 0 ? (
              displayProducts.map((product) => (
                <tr key={String(product.id)}>
                  <td>
                    <img
                      src={product.image || "https://via.placeholder.com/50"}
                      alt={getProductName(product)}
                      className="admin-product-img"
                    />
                  </td>
                  <td className="admin-product-name">
                    <span className="admin-product-name-text">{getProductName(product)}</span>
                  </td>
                  <td className="admin-product-category">{getCategoryLabel(product.category)}</td>
                  <td className="admin-product-category">{product.brand || "Unknown"}</td>
                  <td className="admin-product-price">
                    {formatCurrency(product.numericPrice ?? product.price)}
                  </td>
                  <td className="admin-product-stock">{product.stock ?? 0}</td>
                  <td className="admin-product-status">
                    <ProductStatusBadge stock={product.stock ?? 0} />
                  </td>
                  <td className="admin-actions-td">
                    <div className="admin-action-group">
                      <button
                        onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                        className="btn-edit"
                        type="button"
                      >
                        <Edit size={16} /> Edit
                      </button>
                      <button
                        onClick={() => setProductToDelete(product)}
                        className="btn-delete"
                        type="button"
                        disabled={isDeleting}
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="admin-empty-state admin-product-feedback">
                  <strong>No products found</strong>
                  <span>Try changing your search or filters.</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="admin-pagination-wrapper">
        <ProductPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onPrevious={() => setCurrentPage((page) => Math.max(1, page - 1))}
          onNext={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
        />
      </div>

      {productToDelete && (
        <div
          className="admin-modal-overlay"
          role="presentation"
          onClick={() => !isDeleting && setProductToDelete(null)}
        >
          <div
            className="admin-modal-box admin-delete-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-product-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 id="delete-product-title">Delete product?</h3>
            <p>
              This will permanently remove <strong>{getProductName(productToDelete)}</strong> from
              the catalog.
            </p>
            <div className="admin-delete-actions">
              <button
                className="admin-cancel-button"
                type="button"
                disabled={isDeleting}
                onClick={() => setProductToDelete(null)}
              >
                Cancel
              </button>
              <button
                className="btn-delete"
                type="button"
                disabled={isDeleting}
                onClick={handleDelete}
              >
                {isDeleting && <span className="admin-spinner" />}{" "}
                {isDeleting ? "Deleting..." : "Delete product"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Admin;
