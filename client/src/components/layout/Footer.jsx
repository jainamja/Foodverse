import { Link } from 'react-router-dom';
import { FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="glass rounded-none border-b-0 border-x-0 mt-20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <span className="text-white font-bold">FV</span>
              </div>
              <span className="text-xl font-bold gradient-text">FoodVerse</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Experience the future of food delivery. Premium quality, lightning-fast delivery, and an unforgettable taste experience.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/food_verse12/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-400 transition-colors"><FiInstagram size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-primary-400 transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-primary-400 transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/terms" className="hover:text-primary-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/cookies" className="hover:text-primary-400 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to get special offers and updates.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email" className="glass-input text-sm py-2" />
              <button type="submit" className="glass-btn px-4 py-2 text-sm">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} FoodVerse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
