import { useMemo, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ShoppingCart, ShieldCheck, Cpu } from "lucide-react";

import LoadingScreen from "../../components/LoadingScreen";
import ProductGrid from "../../components/Product/ProductGrid/ProductGrid";
import RatingStars from "../../components/RatingStars";
import { DEFAULT_PRODUCT_LIMIT } from "../../constants/product";
import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";
import { useCreateReview } from "../../hooks/useCreateReview";
import { useDeleteReview } from "../../hooks/useDeleteReview";
import { getProductDetailQueryKey, useProducts } from "../../hooks/products/useProducts";
import { useProductReviews } from "../../hooks/useProductReviews";
import { useUpdateReview } from "../../hooks/useUpdateReview";
import type { ReviewDocument, ReviewUser } from "../../services/review/types";
import { getProductById } from "../../services/product/productApi";
import { getAvailableStock } from "../../utils/availableStock";
import { getCategoryLabel } from "../../utils/categoryLabel";
import { getStockLabel, getStockLevel } from "../../utils/stockStatus";
import "./ProductDetail.css";

const getReviewUserId = (review: ReviewDocument) =>
  typeof review.userId === "string" ? review.userId : review.userId?._id;

const getReviewUserName = (user: string | ReviewUser) => {
  if (typeof user === "string") {
    return "Người dùng";
  }

  return (
    [user.first_name, user.last_name].filter(Boolean).join(" ").trim() ||
    user.username ||
    (user.email ? user.email.split("@")[0] : "Người dùng")
  );
};

const formatReviewDate = (value?: string) => {
  if (!value) {
    return "";
  }

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
};

const ProductDetail = () => {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { handleAddToCart } = useCart();
  const [showConfirm, setShowConfirm] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [reviewMessage, setReviewMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const {
    data: product,
    isLoading,
  } = useQuery({
    queryKey: getProductDetailQueryKey(id),
    queryFn: () => getProductById(id),
    enabled: Boolean(id),
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });

  const { data: relatedResponse, isLoading: relatedLoading } = useProducts({
    category: product?.category,
    page: 1,
    limit: DEFAULT_PRODUCT_LIMIT,
  });
  const { data: reviewsResponse, isLoading: reviewsLoading } = useProductReviews(id);
  const { mutate: createReview, isPending: isCreatingReview } = useCreateReview(id);
  const { mutate: updateReview, isPending: isUpdatingReview } = useUpdateReview(id);
  const { mutate: deleteReview, isPending: isDeletingReview } = useDeleteReview(id);

  const relatedProducts = useMemo(
    () =>
      (relatedResponse?.items ?? [])
        .filter((item) => String(item.id) !== String(product?.id))
        .slice(0, 4),
    [product?.id, relatedResponse?.items]
  );
  const reviews = reviewsResponse?.data ?? [];
  const currentUserReview = reviews.find((review) => String(getReviewUserId(review)) === String(currentUser?.id));
  const isReviewSubmitting = isCreatingReview || isUpdatingReview;

  if (isLoading) {
    return (
      <div className="product-detail-container">
        <LoadingScreen text="Đang tải thông tin sản phẩm..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-container product-detail-not-found">
        <h2>Không tìm thấy sản phẩm!</h2>
        <button className="btn-back" onClick={() => navigate("/")}>
          Quay lại trang chủ
        </button>
      </div>
    );
  }

  const availableStock = getAvailableStock(product);
  const stockLevel = getStockLevel(availableStock);
  const stockLabel = getStockLabel(availableStock);
  const isOutOfStock = stockLevel === "out-of-stock";

  const handleConfirmBuy = () => {
    if (isOutOfStock) {
      return;
    }

    handleAddToCart(product);
    setShowConfirm(false);
    navigate("/cart");
  };

  const resetReviewForm = () => {
    setReviewRating(0);
    setReviewComment("");
    setEditingReviewId(null);
  };

  const handleEditReview = (review: ReviewDocument) => {
    setReviewMessage(null);
    setEditingReviewId(review._id || null);
    setReviewRating(review.rating);
    setReviewComment(review.comment || "");
  };

  const handleReviewSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReviewMessage(null);

    if (!currentUser) {
      setReviewMessage({ type: "error", text: "Vui lòng đăng nhập để đánh giá sản phẩm." });
      return;
    }

    if (!reviewRating) {
      setReviewMessage({ type: "error", text: "Vui lòng chọn số sao đánh giá." });
      return;
    }

    if (!reviewComment.trim()) {
      setReviewMessage({ type: "error", text: "Vui lòng nhập nội dung đánh giá." });
      return;
    }

    const payload = {
      rating: reviewRating,
      comment: reviewComment.trim(),
    };

    if (editingReviewId) {
      updateReview(
        { id: editingReviewId, data: payload },
        {
          onSuccess: () => {
            setReviewMessage({ type: "success", text: "Cập nhật đánh giá thành công." });
            resetReviewForm();
          },
          onError: (error: any) => {
            setReviewMessage({ type: "error", text: error.response?.data?.message || "Cập nhật đánh giá thất bại." });
          },
        }
      );
      return;
    }

    createReview(payload, {
      onSuccess: () => {
        setReviewMessage({ type: "success", text: "Gửi đánh giá thành công." });
        resetReviewForm();
      },
      onError: (error: any) => {
        setReviewMessage({ type: "error", text: error.response?.data?.message || "Gửi đánh giá thất bại." });
      },
    });
  };

  const handleDeleteReview = (reviewId?: string) => {
    if (!reviewId || !window.confirm("Bạn có chắc muốn xóa đánh giá này?")) {
      return;
    }

    setReviewMessage(null);
    deleteReview(reviewId, {
      onSuccess: () => {
        setReviewMessage({ type: "success", text: "Xóa đánh giá thành công." });
        if (editingReviewId === reviewId) {
          resetReviewForm();
        }
      },
      onError: (error: any) => {
        setReviewMessage({ type: "error", text: error.response?.data?.message || "Xóa đánh giá thất bại." });
      },
    });
  };

  return (
    <div className="product-detail-container">
      <button onClick={() => navigate("/")} className="btn-back">
        <ArrowLeft size={20} /> Quay lại trang chủ
      </button>

      <div className="product-detail-content">
        <div className="product-image-section">
          <img src={product.image || "https://via.placeholder.com/400"} alt={product.name} className="product-main-image" />
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{product.name}</h1>
          <div className="product-price-box">
            {product.price || "Liên hệ"}
            {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
          </div>

          {/* Trang chi tiết phải dùng cùng cách tính tồn kho còn lại với giỏ hàng và thẻ sản phẩm. */}
          <div className={`product-stock-badge ${stockLevel}`}>{stockLabel}</div>
          <div className="product-rating-summary">
            <RatingStars value={product.averageRating ?? 0} readonly size={22} />
            <span>{(product.averageRating ?? 0).toFixed(1)} / 5</span>
            <span className="product-rating-count">Tổng đánh giá: {product.totalReviews ?? 0}</span>
          </div>

          <div className="promo-box">
            <div className="promo-header">Khuyến mãi và ưu đãi</div>
            <div className="promo-content">
              Thương hiệu: {product.brand || "Đang cập nhật"} <br />
              Giảm giá: {product.discount || "Mới"} <br />
              Đã bán: {product.soldQuantity ?? 0} sản phẩm
            </div>
          </div>

          <div className="specs-box">
            <h3 className="specs-title">Thông số kỹ thuật</h3>
            <ul className="specs-list">
              <li className="specs-item">
                <strong>Mã máy (SKU):</strong> {product.sku || product.id}
              </li>
              <li className="specs-item specs-category">
                <strong>Danh mục:</strong> {getCategoryLabel(product.category)}
              </li>
              <li className="specs-item">
                <strong>Thương hiệu:</strong> {product.brand || "Đang cập nhật"}
              </li>
              <li className="specs-item">
                <strong>Còn lại:</strong> {availableStock}
              </li>
              <li className="specs-item">
                <strong>Trạng thái kho:</strong> {stockLabel}
              </li>
              <li className="specs-item">
                <strong>Đánh giá:</strong> {(product.averageRating ?? 0).toFixed(1)}/5 ({product.totalReviews ?? 0} lượt)
              </li>
              <li className="specs-item">
                <Cpu size={16} className="specs-icon" /> <strong>Mô tả:</strong>{" "}
                {product.description || product.promoText || "Đang cập nhật..."}
              </li>
              {product.specifications?.map((spec) => (
                <li key={spec} className="specs-item">
                  <strong>Thông tin:</strong> {spec}
                </li>
              ))}
              <li className="specs-item">
                <ShieldCheck size={16} className="specs-icon" /> <strong>Bảo hành:</strong> 12 tháng chính hãng
              </li>
            </ul>
          </div>

          <div className="product-actions">
            <button
              onClick={() => {
                if (isOutOfStock) {
                  return;
                }
                handleAddToCart(product);
              }}
              className="btn-add-cart"
              disabled={isOutOfStock}
            >
              <ShoppingCart size={20} /> {isOutOfStock ? "Hết hàng" : "Thêm vào giỏ"}
            </button>
            <button onClick={() => setShowConfirm(true)} className="btn-buy-now" disabled={isOutOfStock}>
              Mua ngay
            </button>
          </div>
        </div>
      </div>

      <section className="product-reviews-section">
        <div className="product-reviews-header">
          <div>
            <p className="reviews-kicker">Đánh giá sản phẩm</p>
            <h2>Đánh giá và xếp hạng</h2>
          </div>
          <div className="reviews-score-card">
            <RatingStars value={product.averageRating ?? 0} readonly size={24} />
            <strong>{(product.averageRating ?? 0).toFixed(1)} / 5</strong>
            <span>Tổng đánh giá: {product.totalReviews ?? 0}</span>
          </div>
        </div>

        {reviewMessage && <div className={`review-message ${reviewMessage.type}`}>{reviewMessage.text}</div>}

        {currentUser ? (
          !currentUserReview || editingReviewId ? (
            <form className="review-form" onSubmit={handleReviewSubmit}>
              <div className="review-form-row">
                <label>Đánh giá sao</label>
                <RatingStars value={reviewRating} onChange={setReviewRating} size={26} />
              </div>
              <div className="review-form-row">
                <label>Bình luận</label>
                <textarea
                  value={reviewComment}
                  onChange={(event) => setReviewComment(event.target.value)}
                  placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..."
                  rows={4}
                />
              </div>
              <div className="review-form-actions">
                {editingReviewId && (
                  <button type="button" className="btn-review-secondary" onClick={resetReviewForm} disabled={isReviewSubmitting}>
                    Hủy
                  </button>
                )}
                <button type="submit" className="btn-review-primary" disabled={isReviewSubmitting || !reviewRating || !reviewComment.trim()}>
                  {isReviewSubmitting ? "Đang lưu..." : editingReviewId ? "Lưu đánh giá" : "Gửi đánh giá"}
                </button>
              </div>
            </form>
          ) : (
            <div className="review-own-notice">Bạn đã đánh giá sản phẩm này. Bạn có thể chỉnh sửa đánh giá trong danh sách bên dưới.</div>
          )
        ) : (
          <div className="review-login-notice">Đăng nhập để viết đánh giá cho sản phẩm này.</div>
        )}

        <div className="review-list">
          {reviewsLoading ? (
            <LoadingScreen text="Đang tải đánh giá..." />
          ) : reviews.length === 0 ? (
            <div className="review-empty">Chưa có đánh giá nào.</div>
          ) : (
            reviews.map((review) => {
              const isOwnReview = String(getReviewUserId(review)) === String(currentUser?.id);

              return (
                <article key={review._id} className="review-card">
                  <div className="review-card-header">
                    <div>
                      <h3>{getReviewUserName(review.userId)}</h3>
                      <div className="review-meta">
                        <RatingStars value={review.rating} readonly size={18} />
                        <span>{formatReviewDate(review.createdAt)}</span>
                      </div>
                    </div>
                    {isOwnReview && (
                      <div className="review-card-actions">
                        <button type="button" onClick={() => handleEditReview(review)}>
                          Sửa
                        </button>
                        <button type="button" onClick={() => handleDeleteReview(review._id)} disabled={isDeletingReview}>
                          Xóa
                        </button>
                      </div>
                    )}
                  </div>
                  <p>{review.comment}</p>
                </article>
              );
            })
          )}
        </div>
      </section>

      <section style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          <div>
            <p style={{ margin: 0, color: "#ee0033", fontWeight: 700 }}>Cùng danh mục</p>
            <h2 style={{ margin: "6px 0 0", color: "#ffffff" }}>Sản phẩm liên quan</h2>
          </div>
        </div>

        {relatedLoading ? (
          <LoadingScreen text="Đang tải sản phẩm liên quan..." />
        ) : (
          <ProductGrid products={relatedProducts} onAddToCart={handleAddToCart} />
        )}
      </section>

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3 className="modal-title">Bạn muốn mua mặt hàng này chứ?</h3>
            <div className="modal-buttons">
              <button onClick={handleConfirmBuy} className="btn-confirm-yes">
                Có
              </button>
              <button onClick={() => setShowConfirm(false)} className="btn-confirm-no">
                Không
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
