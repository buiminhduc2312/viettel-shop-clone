import { useState, useEffect } from "react";

const AdminProduct = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // --- CÁC STATE DÀNH CHO FORM THÊM SẢN PHẨM ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    originalPrice: "",
    image: "",
    description: "",
    category: "phone",
  });

  // Gọi API lấy danh sách sản phẩm
  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/products");
      const data = await response.json();
      setProducts(data.data || data || []);
    } catch (error) {
      console.error("Lỗi khi tải sản phẩm:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Xử lý XÓA
  const handleDelete = async (productId: string) => {
    const isConfirm = window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?");
    if (!isConfirm) return;

    try {
      const response = await fetch(`http://localhost:3000/products/${productId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Xóa sản phẩm thành công!");
        setProducts(products.filter((p) => p._id !== productId && p.id !== productId));
      } else {
        alert("Xóa thất bại!");
      }
    } catch (error) {
      console.error("Lỗi khi xóa:", error);
      alert("Không kết nối được với máy chủ.");
    }
  };

  const handleOpenAddModal = () => {
    setFormData({
      name: "",
      price: "",
      originalPrice: "",
      image: "",
      description: "",
      category: "phone",
    });
    setIsModalOpen(true);
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      alert("Vui lòng nhập ít nhất Tên và Giá bán!");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          price: Number(formData.price),
          originalPrice: Number(formData.originalPrice) || Number(formData.price),
          image: formData.image || "https://via.placeholder.com/150",
          description: formData.description,
          category: formData.category,
        }),
      });

      if (response.ok) {
        alert("🎉 Thêm sản phẩm thành công!");
        setIsModalOpen(false);
        fetchProducts();
      } else {
        const errorData = await response.json();
        alert("Thêm thất bại: " + (errorData.message || "Kiểm tra lại dữ liệu"));
      }
    } catch (error) {
      console.error("Lỗi khi thêm:", error);
      alert("Không kết nối được với máy chủ.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Quản lý Sản Phẩm (Admin)</h2>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={handleOpenAddModal}
          style={{
            padding: "10px 20px",
            background: "#ee0033",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px",
          }}
        >
          + Thêm Sản Phẩm Mới
        </button>
      </div>

      {isLoading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #ddd" }}>
          <thead style={{ background: "#f4f4f4" }}>
            <tr>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>STT</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Hình ảnh</th>
              <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>
                Tên Sản phẩm
              </th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Giá (VNĐ)</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item, index) => (
              <tr key={item._id || item.id}>
                <td style={{ padding: "12px", border: "1px solid #ddd", textAlign: "center" }}>
                  {index + 1}
                </td>
                <td style={{ padding: "12px", border: "1px solid #ddd", textAlign: "center" }}>
                  <img
                    src={item.image || "https://via.placeholder.com/50"}
                    alt={item.name}
                    width="50"
                    height="50"
                    style={{ objectFit: "cover" }}
                  />
                </td>
                <td style={{ padding: "12px", border: "1px solid #ddd" }}>{item.name}</td>
                <td style={{ padding: "12px", border: "1px solid #ddd", textAlign: "center" }}>
                  {item.price?.toLocaleString() || 0} đ
                </td>
                <td style={{ padding: "12px", border: "1px solid #ddd", textAlign: "center" }}>
                  <button
                    style={{
                      marginRight: "10px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      background: "#f0f0f0",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                    }}
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => handleDelete(item._id || item.id)}
                    style={{
                      padding: "6px 12px",
                      background: "red",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                      borderRadius: "4px",
                    }}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: "20px" }}>
                  Chưa có sản phẩm nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "white",
              padding: "24px",
              borderRadius: "8px",
              width: "400px",
              maxWidth: "90%",
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: "20px" }}>Thêm Sản Phẩm Mới</h3>

            <form onSubmit={handleAddSubmit}>
              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                  Tên sản phẩm *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                  required
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                  Danh mục
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                >
                  <option value="phone">Điện thoại</option>
                  <option value="laptop">Laptop</option>
                  <option value="tablet">Máy tính bảng</option>
                  <option value="smartwatch">Đồng hồ thông minh</option>
                </select>
              </div>

              <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                    Giá bán *
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                    required
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                    Giá gốc
                  </label>
                  <input
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                    style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                  Link ảnh (URL)
                </label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://..."
                  style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                  Mô tả ngắn
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    padding: "8px 16px",
                    cursor: "pointer",
                    background: "#ccc",
                    border: "none",
                    borderRadius: "4px",
                  }}
                  disabled={isSubmitting}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  style={{
                    padding: "8px 16px",
                    cursor: "pointer",
                    background: "#ee0033",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                  }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Đang lưu..." : "Lưu Sản Phẩm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProduct;
