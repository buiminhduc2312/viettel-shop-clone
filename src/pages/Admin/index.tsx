import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, LogOut, Smartphone, X } from "lucide-react";

const AdminProduct = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Dữ liệu form
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "phone",
    image: "",
  });

  // 1. TẢI DỮ LIỆU SẢN PHẨM
  const fetchProducts = () => {
    fetch("http://localhost:3001/products")
      .then((res) => res.json())
      .then((data) => {
        let rawProducts = [];
        if (Array.isArray(data)) rawProducts = data;
        else if (data.data && Array.isArray(data.data)) rawProducts = data.data;
        else if (data.items && Array.isArray(data.items)) rawProducts = data.items;
        setProducts(rawProducts);
      })
      .catch((err) => console.error("Lỗi tải sản phẩm:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 2. HÀM XÓA SẢN PHẨM
  const handleDelete = async (id: string) => {
    if (!window.confirm("Sếp có chắc chắn muốn xóa sản phẩm này khỏi kho không?")) return;

    try {
      const response = await fetch(`http://localhost:3001/products/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        alert("Đã xóa thành công!");
        fetchProducts(); // Tải lại danh sách
      } else {
        alert("Xóa thất bại! Có thể Backend chưa có API này.");
      }
    } catch (error) {
      console.error("Lỗi xóa:", error);
    }
  };

  // 3. MỞ FORM THÊM MỚI
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({ name: "", price: "", category: "phone", image: "" });
    setIsModalOpen(true);
  };

  // 4. MỞ FORM SỬA SẢN PHẨM
  const handleOpenEdit = (product: any) => {
    setEditingId(product._id || product.id);
    setFormData({
      name: product.name || "",
      price: product.price || product.originalPrice || "",
      category: product.category || "phone",
      image: product.image || "",
    });
    setIsModalOpen(true);
  };

  // 5. LƯU DỮ LIỆU (THÊM HOẶC SỬA)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Nếu có editingId -> Đang Sửa (PUT), Nếu không -> Đang Thêm (POST)
    const url = editingId
      ? `http://localhost:3001/products/${editingId}`
      : `http://localhost:3001/products`;
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert(editingId ? "Cập nhật thành công!" : "Thêm mới thành công!");
        setIsModalOpen(false);
        fetchProducts(); // Tải lại danh sách
      } else {
        alert("Thao tác thất bại! Có thể Backend chưa viết API xử lý việc này.");
      }
    } catch (error) {
      console.error("Lỗi lưu sản phẩm:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userRole");
    window.location.href = "/";
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#121212",
        color: "#fff",
        position: "relative",
      }}
    >
      {/* SIDEBAR */}
      <div
        style={{
          width: "250px",
          borderRight: "1px solid #333",
          padding: "20px",
          backgroundColor: "#1a1a1a",
        }}
      >
        <h2
          style={{
            color: "#ee0033",
            textAlign: "center",
            marginBottom: "40px",
            borderBottom: "1px solid #333",
            paddingBottom: "20px",
          }}
        >
          Admin Panel
        </h2>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "15px",
            backgroundColor: "#ee0033",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          <Smartphone size={20} /> Quản lý Sản phẩm
        </div>
      </div>

      {/* NỘI DUNG CHÍNH */}
      <div style={{ flex: 1, padding: "30px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
            paddingBottom: "20px",
            borderBottom: "1px solid #333",
          }}
        >
          <h2 style={{ margin: 0 }}>Kho Hàng Viettel Store</h2>
          <button
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              backgroundColor: "#333",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Đăng Xuất <LogOut size={16} />
          </button>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <button
            onClick={handleOpenAdd}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            <Plus size={18} /> Thêm Sản Phẩm Mới
          </button>
        </div>

        {/* BẢNG SẢN PHẨM */}
        <div style={{ backgroundColor: "#1a1a1a", borderRadius: "8px", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead style={{ backgroundColor: "#333" }}>
              <tr>
                <th style={{ padding: "15px" }}>Hình ảnh</th>
                <th style={{ padding: "15px" }}>Tên sản phẩm</th>
                <th style={{ padding: "15px" }}>Giá bán</th>
                <th style={{ padding: "15px" }}>Danh mục</th>
                <th style={{ padding: "15px", textAlign: "center" }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((p, index) => {
                  const id = p._id || p.id;
                  return (
                    <tr key={index} style={{ borderBottom: "1px solid #333" }}>
                      <td style={{ padding: "15px" }}>
                        <img
                          src={p.image || "https://via.placeholder.com/50"}
                          alt={p.name}
                          style={{
                            width: "50px",
                            height: "50px",
                            objectFit: "cover",
                            borderRadius: "4px",
                          }}
                        />
                      </td>
                      <td style={{ padding: "15px", fontWeight: "bold" }}>
                        {p.name || "Chưa có tên"}
                      </td>
                      <td style={{ padding: "15px", color: "#ee0033", fontWeight: "bold" }}>
                        {p.price ? p.price.toLocaleString("vi-VN") + " đ" : "Liên hệ"}
                      </td>
                      <td style={{ padding: "15px", textTransform: "capitalize" }}>
                        {p.category || "phone"}
                      </td>
                      <td style={{ padding: "15px", textAlign: "center" }}>
                        <button
                          onClick={() => handleOpenEdit(p)}
                          style={{
                            padding: "6px 12px",
                            marginRight: "10px",
                            backgroundColor: "#007bff",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }}
                        >
                          <Edit size={16} /> Sửa
                        </button>
                        <button
                          onClick={() => handleDelete(id)}
                          style={{
                            padding: "6px 12px",
                            backgroundColor: "#dc3545",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }}
                        >
                          <Trash2 size={16} /> Xóa
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} style={{ padding: "30px", textAlign: "center", color: "#888" }}>
                    Kho hàng trống...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL THÊM/SỬA SẢN PHẨM */}
      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              backgroundColor: "#242424",
              padding: "30px",
              borderRadius: "8px",
              width: "400px",
              position: "relative",
            }}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                background: "none",
                border: "none",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              <X size={24} />
            </button>
            <h3
              style={{
                marginTop: 0,
                marginBottom: "20px",
                borderBottom: "1px solid #444",
                paddingBottom: "10px",
              }}
            >
              {editingId ? "Sửa Sản Phẩm" : "Thêm Sản Phẩm Mới"}
            </h3>

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "15px" }}
            >
              <div>
                <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>
                  Tên sản phẩm
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "4px",
                    border: "1px solid #444",
                    backgroundColor: "#333",
                    color: "#fff",
                    boxSizing: "border-box",
                  }}
                  required
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>
                  Giá bán (Chỉ nhập số)
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "4px",
                    border: "1px solid #444",
                    backgroundColor: "#333",
                    color: "#fff",
                    boxSizing: "border-box",
                  }}
                  required
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>
                  Danh mục
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "4px",
                    border: "1px solid #444",
                    backgroundColor: "#333",
                    color: "#fff",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="phone">Điện thoại</option>
                  <option value="laptop">Laptop</option>
                  <option value="tablet">Máy tính bảng</option>
                  <option value="smartwatch">Đồng hồ thông minh</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>
                  Link hình ảnh (URL)
                </label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://..."
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "4px",
                    border: "1px solid #444",
                    backgroundColor: "#333",
                    color: "#fff",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  marginTop: "10px",
                  padding: "12px",
                  backgroundColor: "#ee0033",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {editingId ? "Lưu Thay Đổi" : "Tạo Sản Phẩm"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProduct;
