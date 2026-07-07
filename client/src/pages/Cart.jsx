import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiTrash2, FiMinus, FiPlus, FiArrowRight } from 'react-icons/fi';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, subtotal, deliveryFee, tax, grandTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Please login to view your cart</h2>
        <Link to="/login" className="glass-btn">Login Now</Link>
      </div>
    );
  }

  if (!cart?.items?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-400 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/restaurants" className="glass-btn">Browse Restaurants</Link>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-400">{cart.items.length} items</span>
            <button onClick={clearCart} className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1">
              <FiTrash2 /> Clear Cart
            </button>
          </div>
          
          {cart.items.map((item) => (
            <div key={item._id} className="glass p-4 flex gap-4 items-center">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
              <div className="flex-grow">
                <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                <p className="text-primary-400 font-bold mb-3">₹{item.price}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-white/5 rounded-lg p-1 border border-white/10">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-md transition-colors"
                    >
                      <FiMinus size={14} />
                    </button>
                    <span className="w-4 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-md transition-colors text-primary-400"
                    >
                      <FiPlus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-gray-500 hover:text-red-400 transition-colors p-2"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="font-bold text-lg">
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))}
        </div>
        
        <div>
          <div className="glass p-6 sticky top-24">
            <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Order Summary</h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Taxes</span>
                <span>₹{tax}</span>
              </div>
            </div>
            <div className="border-t border-white/10 pt-4 mb-8 flex justify-between items-center text-xl font-bold">
              <span>Total</span>
              <span className="text-primary-400">₹{grandTotal}</span>
            </div>
            
            <button
              onClick={() => navigate('/checkout')}
              className="glass-btn w-full flex items-center justify-center gap-2 text-lg py-4"
            >
              Proceed to Checkout <FiArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
