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
    return "Nguoi dung";
  }

  return (
    [user.first_name, user.last_name].filter(Boolean).join(" ").trim() ||
    user.username ||
    (user.email ? user.email.split("@")[0] : "Nguoi dung")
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
        <LoadingScreen text="Dang tai thong tin san pham..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-container product-detail-not-found">
        <h2>Khong tim thay san pham!</h2>
        <button className="btn-back" onClick={() => navigate("/")}>
          Quay ve trang chu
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
      setReviewMessage({ type: "error", text: "Vui long dang nhap de danh gia san pham." });
      return;
    }

    if (!reviewRating) {
      setReviewMessage({ type: "error", text: "Vui long chon so sao danh gia." });
      return;
    }

    if (!reviewComment.trim()) {
      setReviewMessage({ type: "error", text: "Vui long nhap noi dung danh gia." });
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
            setReviewMessage({ type: "success", text: "Cap nhat danh gia thanh cong." });
            resetReviewForm();
          },
          onError: (error: any) => {
            setReviewMessage({ type: "error", text: error.response?.data?.message || "Cap nhat danh gia that bai." });
          },
        }
      );
      return;
    }

    createReview(payload, {
      onSuccess: () => {
        setReviewMessage({ type: "success", text: "Gui danh gia thanh cong." });
        resetReviewForm();
      },
      onError: (error: any) => {
        setReviewMessage({ type: "error", text: error.response?.data?.message || "Gui danh gia that bai." });
      },
    });
  };

  const handleDeleteReview = (reviewId?: string) => {
    if (!reviewId || !window.confirm("Ban co chac muon xoa danh gia nay?")) {
      return;
    }

    setReviewMessage(null);
    deleteReview(reviewId, {
      onSuccess: () => {
        setReviewMessage({ type: "success", text: "Xoa danh gia thanh cong." });
        if (editingReviewId === reviewId) {
          resetReviewForm();
        }
      },
      onError: (error: any) => {
        setReviewMessage({ type: "error", text: error.response?.data?.message || "Xoa danh gia that bai." });
      },
    });
  };

  return (
    <div className="product-detail-container">
      <button onClick={() => navigate("/")} className="btn-back">
        <ArrowLeft size={20} /> Quay lai trang chu
      </button>

      <div className="product-detail-content">
        <div className="product-image-section">
          <img src={product.image || "https://via.placeholder.com/400"} alt={product.name} className="product-main-image" />
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{product.name}</h1>
          <div className="product-price-box">
            {product.price || "Lien he"}
            {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
          </div>

          {/* Product detail must use the same remaining-stock calculation as cart actions and product cards. */}
          <div className={`product-stock-badge ${stockLevel}`}>{stockLabel}</div>
          <div className="product-rating-summary">
            <RatingStars value={product.averageRating ?? 0} readonly size={22} />
            <span>{(product.averageRating ?? 0).toFixed(1)} / 5</span>
            <span className="product-rating-count">Total Reviews: {product.totalReviews ?? 0}</span>
          </div>

          <div className="promo-box">
            <div className="promo-header">Khuyen mai va uu dai</div>
            <div className="promo-content">
              Thuong hieu: {product.brand || "Dang cap nhat"} <br />
              Giam gia: {product.discount || "Moi"} <br />
              Da ban: {product.soldQuantity ?? 0} san pham
            </div>
          </div>

          <div className="specs-box">
            <h3 className="specs-title">Thong so ky thuat</h3>
            <ul className="specs-list">
              <li className="specs-item">
                <strong>Ma may (SKU):</strong> {product.sku || product.id}
              </li>
              <li className="specs-item specs-category">
                <strong>Danh muc:</strong> {getCategoryLabel(product.category)}
              </li>
              <li className="specs-item">
                <strong>Thuong hieu:</strong> {product.brand || "Dang cap nhat"}
              </li>
              <li className="specs-item">
                <strong>Con lai:</strong> {availableStock}
              </li>
              <li className="specs-item">
                <strong>Trang thai kho:</strong> {stockLabel}
              </li>
              <li className="specs-item">
                <strong>Danh gia:</strong> {(product.averageRating ?? 0).toFixed(1)}/5 ({product.totalReviews ?? 0} reviews)
              </li>
              <li className="specs-item">
                <Cpu size={16} className="specs-icon" /> <strong>Mo ta:</strong>{" "}
                {product.description || product.promoText || "Dang cap nhat..."}
              </li>
              {product.specifications?.map((spec) => (
                <li key={spec} className="specs-item">
                  <strong>Thong tin:</strong> {spec}
                </li>
              ))}
              <li className="specs-item">
                <ShieldCheck size={16} className="specs-icon" /> <strong>Bao hanh:</strong> 12 thang chinh hang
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
              <ShoppingCart size={20} /> {isOutOfStock ? "HET HANG" : "THEM VAO GIO"}
            </button>
            <button onClick={() => setShowConfirm(true)} className="btn-buy-now" disabled={isOutOfStock}>
              MUA NGAY
            </button>
          </div>
        </div>
      </div>

      <section className="product-reviews-section">
        <div className="product-reviews-header">
          <div>
            <p className="reviews-kicker">Danh gia san pham</p>
            <h2>Reviews & Ratings</h2>
          </div>
          <div className="reviews-score-card">
            <RatingStars value={product.averageRating ?? 0} readonly size={24} />
            <strong>{(product.averageRating ?? 0).toFixed(1)} / 5</strong>
            <span>Total Reviews: {product.totalReviews ?? 0}</span>
          </div>
        </div>

        {reviewMessage && <div className={`review-message ${reviewMessage.type}`}>{reviewMessage.text}</div>}

        {currentUser ? (
          !currentUserReview || editingReviewId ? (
            <form className="review-form" onSubmit={handleReviewSubmit}>
              <div className="review-form-row">
                <label>Rating</label>
                <RatingStars value={reviewRating} onChange={setReviewRating} size={26} />
              </div>
              <div className="review-form-row">
                <label>Comment</label>
                <textarea
                  value={reviewComment}
                  onChange={(event) => setReviewComment(event.target.value)}
                  placeholder="Chia se trai nghiem cua ban ve san pham..."
                  rows={4}
                />
              </div>
              <div className="review-form-actions">
                {editingReviewId && (
                  <button type="button" className="btn-review-secondary" onClick={resetReviewForm} disabled={isReviewSubmitting}>
                    Huy
                  </button>
                )}
                <button type="submit" className="btn-review-primary" disabled={isReviewSubmitting || !reviewRating || !reviewComment.trim()}>
                  {isReviewSubmitting ? "Dang luu..." : editingReviewId ? "Luu danh gia" : "Gui danh gia"}
                </button>
              </div>
            </form>
          ) : (
            <div className="review-own-notice">Ban da danh gia san pham nay. Ban co the chinh sua danh gia trong danh sach ben duoi.</div>
          )
        ) : (
          <div className="review-login-notice">Dang nhap de viet danh gia cho san pham nay.</div>
        )}

        <div className="review-list">
          {reviewsLoading ? (
            <LoadingScreen text="Dang tai danh gia..." />
          ) : reviews.length === 0 ? (
            <div className="review-empty">No reviews yet</div>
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
                          Edit
                        </button>
                        <button type="button" onClick={() => handleDeleteReview(review._id)} disabled={isDeletingReview}>
                          Delete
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
            <p style={{ margin: 0, color: "#ee0033", fontWeight: 700 }}>Cung danh muc</p>
            <h2 style={{ margin: "6px 0 0", color: "#ffffff" }}>San pham lien quan</h2>
          </div>
        </div>

        {relatedLoading ? (
          <LoadingScreen text="Dang tai san pham lien quan..." />
        ) : (
          <ProductGrid products={relatedProducts} onAddToCart={handleAddToCart} />
        )}
      </section>

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3 className="modal-title">Ban muon mua mat hang nay chu?</h3>
            <div className="modal-buttons">
              <button onClick={handleConfirmBuy} className="btn-confirm-yes">
                Co
              </button>
              <button onClick={() => setShowConfirm(false)} className="btn-confirm-no">
                Khong
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
