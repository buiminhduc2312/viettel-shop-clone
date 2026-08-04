import { useState, type FormEvent } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import LoadingScreen from "../../components/LoadingScreen";
import { PRODUCT_BRANDS, PRODUCT_CATEGORIES } from "../../constants/product";
import { useProductDetail } from "../../hooks/products/useProductDetail";
import { useCreateProduct, useUpdateProduct } from "../../hooks/products/useProductMutations";
import type { ProductWritePayload } from "../../types/product";
import "../Admin/Admin.css";

type AdminProductFormProps = {
  mode: "create" | "edit";
};

const DEFAULT_FORM_DATA: ProductWritePayload = {
  name: "",
  price: 0,
  category: "dien-thoai",
  brand: "apple",
  image: "",
  stock: 0,
};

type AdminProductFormContentProps = {
  mode: "create" | "edit";
  productId?: string;
  initialFormData: ProductWritePayload;
};

const AdminProductFormContent = ({ mode, productId, initialFormData }: AdminProductFormContentProps) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<ProductWritePayload>(initialFormData);
  const { mutateAsync: createProductMutation, isPending: isCreating } = useCreateProduct();
  const { mutateAsync: updateProductMutation, isPending: isUpdating } = useUpdateProduct();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const payload: ProductWritePayload = {
      ...formData,
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
      stock: Number(formData.stock),
    };

    if (mode === "edit" && productId) {
      await updateProductMutation({ id: productId, payload });
    } else {
      await createProductMutation(payload);
    }

    navigate("/admin/products");
  };

  const isSubmitting = isCreating || isUpdating;

  return (
    <>
      <div className="admin-page-title admin-form-page-title">
        <div>
          <h3>{mode === "edit" ? "Chỉnh sửa sản phẩm" : "Tạo sản phẩm"}</h3>
          <p>{mode === "edit" ? `Mã sản phẩm: ${productId}` : "Thêm một sản phẩm mới cho Viettel Store."}</p>
        </div>
        <button type="button" className="btn-logout" onClick={() => navigate("/admin/products")}>
          <ArrowLeft size={16} /> Quay lại
        </button>
      </div>

      <div className="admin-form-panel">
        <form onSubmit={handleSubmit} className="admin-form admin-product-route-form">
          <div>
            <label className="admin-form-label">Ten san pham</label>
            <input
              type="text"
              value={formData.name}
              onChange={(event) => setFormData({ ...formData, name: event.target.value })}
              className="admin-form-input"
              required
            />
          </div>

          <div>
            <label className="admin-form-label">Gia ban (chi nhap so)</label>
            <input
              type="number"
              value={formData.price}
              onChange={(event) => setFormData({ ...formData, price: Number(event.target.value) })}
              className="admin-form-input"
              min={0}
              required
            />
          </div>

          <div>
            <label className="admin-form-label">Gia goc (neu co)</label>
            <input
              type="number"
              value={formData.originalPrice ?? ""}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  originalPrice: event.target.value ? Number(event.target.value) : undefined,
                })
              }
              className="admin-form-input"
              min={0}
            />
          </div>

          <div>
            <label className="admin-form-label">Danh muc</label>
            <select
              value={formData.category}
              onChange={(event) => setFormData({ ...formData, category: event.target.value })}
              className="admin-form-input"
            >
              {PRODUCT_CATEGORIES.filter((option) => option.value).map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="admin-form-label">Thuong hieu</label>
            <select
              value={formData.brand}
              onChange={(event) => setFormData({ ...formData, brand: event.target.value })}
              className="admin-form-input"
            >
              {PRODUCT_BRANDS.filter((option) => option.value).map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="admin-form-label">Ton kho</label>
            <input
              type="number"
              value={formData.stock}
              onChange={(event) => setFormData({ ...formData, stock: Number(event.target.value) })}
              className="admin-form-input"
              min={0}
              required
            />
          </div>

          <div className="admin-form-wide">
            <label className="admin-form-label">Link hinh anh (URL)</label>
            <input
              type="url"
              value={formData.image}
              onChange={(event) => setFormData({ ...formData, image: event.target.value })}
              className="admin-form-input"
              required
            />
          </div>

          <button type="submit" className="btn-add-product btn-submit-form admin-form-submit" disabled={isSubmitting}>
            <Save size={18} /> {isSubmitting ? "Dang xu ly..." : mode === "edit" ? "Cap nhat" : "Them moi"}
          </button>
        </form>
      </div>
    </>
  );
};

const AdminProductForm = ({ mode }: AdminProductFormProps) => {
  const { id } = useParams();
  const { data: product, isLoading, isError } = useProductDetail(mode === "edit" ? id : undefined);

  if (mode === "edit" && isLoading) {
    return <LoadingScreen text="Dang tai san pham..." isGlobal={false} />;
  }

  if (mode === "edit" && (isError || !product)) {
    return <div className="admin-empty-state admin-dashboard-empty">Khong the tai san pham.</div>;
  }

  const initialFormData =
    mode === "edit" && product
      ? {
          name: product.name,
          price: product.numericPrice ?? (typeof product.price === "number" ? product.price : 0),
          originalPrice: product.numericOldPrice || undefined,
          category: product.category || "dien-thoai",
          brand: product.brand || "apple",
          image: product.image || "",
          stock: product.stock ?? 0,
        }
      : DEFAULT_FORM_DATA;

  return (
    <AdminProductFormContent
      key={mode === "edit" ? id : "create"}
      mode={mode}
      productId={id}
      initialFormData={initialFormData}
    />
  );
};

export default AdminProductForm;
