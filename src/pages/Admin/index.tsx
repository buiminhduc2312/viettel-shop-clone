import { useCallback, useEffect, useState } from "react";
import { Edit, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import ProductPagination from "../../components/Product/ProductPagination/ProductPagination";
import { DEFAULT_PRODUCT_LIMIT, DEFAULT_PRODUCT_PAGE, PRODUCT_BRANDS } from "../../constants/product";
import { useDeleteProduct } from "../../hooks/products/useProductMutations";
import { useProductPagination } from "../../hooks/products/useProductPagination";
import { getProducts } from "../../services/product/productApi";
import { getCategoryLabel } from "../../utils/categoryLabel";
import "./Admin.css";

type AdminProduct = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  brand: string;
  stock: number;
  status: "available" | "unavailable";
};

const Admin = () => {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { mutateAsync: deleteProductMutation, isPending: isDeleting } = useDeleteProduct();
  const { currentPage, totalPages, setTotalPages, setCurrentPage, goToPage, goToNextPage, goToPreviousPage } =
    useProductPagination(DEFAULT_PRODUCT_PAGE);

  const fetchProducts = useCallback(
    async (page = currentPage) => {
      setIsLoading(true);

      try {
        const response = await getProducts({
          page,
          limit: DEFAULT_PRODUCT_LIMIT,
        });

        const rawProducts = response.items.map((item) => ({
          id: String(item.id),
          name: item.name ?? "Chua co ten",
          price: item.numericPrice ?? (typeof item.price === "number" ? item.price : 0),
          originalPrice: item.numericOldPrice,
          category: item.category ?? "dien-thoai",
          image: item.image ?? "",
          brand: item.brand ?? "apple",
          stock: item.stock ?? 0,
          status: item.status ?? ((item.stock ?? 0) > 0 ? "available" : "unavailable"),
        }));

        setProducts(rawProducts);
        setTotalPages(response.pagination.totalPages);
      } catch (error) {
        console.error("Loi tai san pham:", error);
        setProducts([]);
        setTotalPages(1);
      } finally {
        setIsLoading(false);
      }
    },
    [currentPage, setTotalPages]
  );

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage, fetchProducts]);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Ban co chac chan muon xoa san pham nay khoi kho khong?")) return;

    try {
      await deleteProductMutation(id);
      if (products.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      } else {
        fetchProducts(currentPage);
      }
    } catch (error) {
      console.error("Loi xoa san pham:", error);
    }
  };

  return (
    <>
      <div className="admin-page-title">
        <h3>Products</h3>
      </div>

      <div className="admin-toolbar">
        <button onClick={() => navigate("/admin/products/new")} className="btn-add-product">
          <Plus size={18} /> Them san pham moi
        </button>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Hinh anh</th>
              <th>Ten san pham</th>
              <th>Gia ban</th>
              <th>Thuong hieu</th>
              <th>Danh muc</th>
              <th>Ton kho</th>
              <th>Trang thai</th>
              <th className="admin-actions-td">Thao tac</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={8} className="admin-empty-state">
                  Dang tai du lieu...
                </td>
              </tr>
            ) : products.length > 0 ? (
              products.map((product) => {
                const stockBadgeClass = product.status === "available" ? "available" : "unavailable";

                return (
                  <tr key={product.id}>
                    <td>
                      <img
                        src={product.image || "https://via.placeholder.com/50"}
                        alt={product.name}
                        className="admin-product-img"
                      />
                    </td>
                    <td className="admin-product-name">
                      <span className="admin-product-name-text">{product.name || "Chua co ten"}</span>
                    </td>
                    <td className="admin-product-price">
                      {Number.isFinite(product.price) ? `${product.price.toLocaleString("vi-VN")} ₫` : "Lien he"}
                    </td>
                    <td className="admin-product-category">
                      {PRODUCT_BRANDS.find((option) => option.value === product.brand)?.label || product.brand}
                    </td>
                    <td className="admin-product-category">{getCategoryLabel(product.category || "dien-thoai")}</td>
                    <td className="admin-product-stock">{product.stock}</td>
                    <td className="admin-product-status">
                      <span className={`admin-status-badge ${stockBadgeClass}`}>
                        {product.status === "available" ? "Available" : "Out of Stock"}
                      </span>
                    </td>
                    <td className="admin-actions-td">
                      <div className="admin-action-group">
                        <button onClick={() => navigate(`/admin/products/edit/${product.id}`)} className="btn-edit">
                          <Edit size={16} /> Sua
                        </button>
                        <button onClick={() => handleDelete(product.id)} className="btn-delete" disabled={isDeleting}>
                          <Trash2 size={16} /> Xoa
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={8} className="admin-empty-state">
                  Kho hang trong...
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
          onPageChange={goToPage}
          onPrevious={goToPreviousPage}
          onNext={goToNextPage}
        />
      </div>
    </>
  );
};

export default Admin;
