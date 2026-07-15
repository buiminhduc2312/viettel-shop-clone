/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { useGetCart, useUpdateCart } from "../hooks/useCartHooks";
import type { CartItem, Product } from "../types";
import { CART_STORAGE_KEY, SESSION_CLEARED_EVENT, getAccessToken } from "../utils/authSession";
import { getAvailableStock } from "../utils/availableStock";

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  handleAddToCart: (product: Product) => void;
  handleRemoveFromCart: (productId: string | number) => void;
  handleClearCart: (options?: { skipServerSync?: boolean }) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const clearPersistedCart = () => {
  window.localStorage.removeItem(CART_STORAGE_KEY);
  window.sessionStorage.removeItem(CART_STORAGE_KEY);
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  // Khởi tạo giỏ hàng từ dữ liệu đã lưu trong trình duyệt.
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const localCart = localStorage.getItem(CART_STORAGE_KEY);
    return localCart ? JSON.parse(localCart) : [];
  });

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Lấy giỏ hàng từ server khi người dùng đã đăng nhập.
  const { data: serverCartData } = useGetCart();
  const { mutateAsync: syncCartToServer } = useUpdateCart();
  const cartSyncQueueRef = useRef(Promise.resolve());
  const cartItemsRef = useRef<CartItem[]>(cartItems);

  useEffect(() => {
    if (serverCartData?.success && serverCartData.cart) {
      // Đồng bộ lại state local theo dữ liệu mới nhất từ server.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCartItems(serverCartData.cart);
    }
  }, [serverCartData]);

  useEffect(() => {
    cartItemsRef.current = cartItems;
  }, [cartItems]);

  useEffect(() => {
    if (getAccessToken()) {
      return;
    }

    if (cartItems.length > 0) {
      // Khi chưa đăng nhập thì lưu tạm giỏ hàng vào localStorage.
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } else {
      clearPersistedCart();
    }
  }, [cartItems]);

  useEffect(() => {
    const resetCart = () => {
      clearPersistedCart();
      setCartItems([]);
    };

    window.addEventListener(SESSION_CLEARED_EVENT, resetCart as EventListener);

    return () => {
      window.removeEventListener(SESSION_CLEARED_EVENT, resetCart as EventListener);
    };
  }, []);

  const queueServerCartSync = (nextCart: CartItem[]) => {
    if (!getAccessToken()) {
      return;
    }

    // Xếp các lần cập nhật nối tiếp nhau để tránh ghi đè trạng thái giỏ hàng.
    cartSyncQueueRef.current = cartSyncQueueRef.current
      .catch(() => undefined)
      .then(async () => {
        await syncCartToServer({ cartItems: nextCart });
      });
  };

  const handleAddToCart = (product: Product) => {
    const currentCart = cartItemsRef.current;

    // Không cho thêm nếu sản phẩm đã hết số lượng khả dụng.
    if (getAvailableStock(product) <= 0) {
      return;
    }

    const existing = currentCart.find((item) => String(item.product.id) === String(product.id));
    const nextCart = existing
      ? currentCart.map((item) =>
          String(item.product.id) === String(product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      : [...currentCart, { product, quantity: 1 }];

    cartItemsRef.current = nextCart;
    setCartItems(nextCart);
    queueServerCartSync(nextCart);
  };

  const handleRemoveFromCart = (productId: string | number) => {
    const currentCart = cartItemsRef.current;
    const existing = currentCart.find((item) => String(item.product.id) === String(productId));

    if (!existing) {
      return;
    }

    const nextCart =
      existing.quantity > 1
        ? currentCart.map((item) =>
            String(item.product.id) === String(productId)
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
        : currentCart.filter((item) => String(item.product.id) !== String(productId));

    cartItemsRef.current = nextCart;
    setCartItems(nextCart);
    queueServerCartSync(nextCart);
  };

  const handleClearCart = (options?: { skipServerSync?: boolean }) => {
    if (!options?.skipServerSync) {
      queueServerCartSync([]);
    }

    cartItemsRef.current = [];
    clearPersistedCart();
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        handleAddToCart,
        handleRemoveFromCart,
        handleClearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
};
