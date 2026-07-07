import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ToastContainer from './components/ui/ToastContainer';
import Home from './pages/Home';
import Foods from './pages/Foods';
import Restaurants from './pages/Restaurants';
import RestaurantDetails from './pages/RestaurantDetails';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Search from './pages/Search';
import About from './pages/About';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Cookies from './pages/Cookies';
import Profile from './pages/Profile';

// Basic Placeholder components for remaining pages to ensure it runs
const ComingSoon = ({ title }) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
    <div className="glass p-12 rounded-2xl text-center max-w-lg w-full border border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-primary-600"></div>
      <h2 className="text-3xl font-bold text-white mb-4">{title}</h2>
      <p className="text-gray-400">This page is currently under construction and will be available soon.</p>
    </div>
  </div>
);

const Checkout = () => <ComingSoon title="Checkout" />;
const Orders = () => <ComingSoon title="Orders" />;
const Favorites = () => <ComingSoon title="Favorites" />;

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="foods" element={<Foods />} />
          <Route path="restaurants" element={<Restaurants />} />
          <Route path="restaurant/:id" element={<RestaurantDetails />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="profile" element={<Profile />} />
          <Route path="orders" element={<Orders />} />
          
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          
          {/* Footer Routes */}
          <Route path="about" element={<About />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
          <Route path="terms" element={<Terms />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="cookies" element={<Cookies />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
