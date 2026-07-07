import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { cartAPI } from '../api/endpoints';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  // Fetch cart from API when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCart({ items: [] });
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await cartAPI.get();
      setCart(res.data.data);
    } catch {
      setCart({ items: [] });
    } finally {
      setLoading(false);
    }
  };

  const addToCart = useCallback(async (foodId, name, price, image, restaurant) => {
    try {
      const res = await cartAPI.addItem({ foodId, name, price, image, quantity: 1, restaurant });
      setCart(res.data.data);
      return true;
    } catch {
      return false;
    }
  }, []);

  const removeFromCart = useCallback(async (itemId) => {
    try {
      const res = await cartAPI.removeItem(itemId);
      setCart(res.data.data);
    } catch (err) {
      console.error('Remove from cart failed:', err);
    }
  }, []);

  const updateQuantity = useCallback(async (itemId, quantity) => {
    try {
      const res = await cartAPI.updateItem(itemId, { quantity });
      setCart(res.data.data);
    } catch (err) {
      console.error('Update quantity failed:', err);
    }
  }, []);

  const clearCart = useCallback(async () => {
    try {
      await cartAPI.clear();
      setCart({ items: [] });
    } catch (err) {
      console.error('Clear cart failed:', err);
    }
  }, []);

  const cartCount = useMemo(
    () => (cart.items || []).reduce((sum, item) => sum + item.quantity, 0),
    [cart.items]
  );

  const subtotal = useMemo(
    () => (cart.items || []).reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart.items]
  );

  const deliveryFee = useMemo(() => (cart.items?.length > 0 ? 49 : 0), [cart.items]);
  const tax = useMemo(() => Math.round(subtotal * 0.05 * 100) / 100, [subtotal]);
  const grandTotal = useMemo(() => subtotal + deliveryFee + tax, [subtotal, deliveryFee, tax]);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
        deliveryFee,
        tax,
        grandTotal,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
