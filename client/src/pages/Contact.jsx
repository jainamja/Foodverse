import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text text-center">Contact Us</h1>
        <p className="text-gray-400 text-center mb-12 text-lg">We'd love to hear from you. Get in touch with our team.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass p-8 rounded-3xl border border-white/10"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                <input type="text" className="glass-input w-full" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                <input type="email" className="glass-input w-full" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Subject</label>
                <input type="text" className="glass-input w-full" placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                <textarea rows="4" className="glass-input w-full resize-none" placeholder="Write your message here..."></textarea>
              </div>
              <button type="submit" className="glass-btn w-full py-3 mt-4">Send Message</button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="glass p-8 rounded-3xl border border-white/10 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                <FiMail className="text-primary-400 text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
                <p className="text-gray-400">Our friendly team is here to help.</p>
                <a href="mailto:support@foodverse.com" className="text-primary-400 hover:underline mt-2 inline-block">support@foodverse.com</a>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl border border-white/10 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <FiPhone className="text-green-400 text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
                <p className="text-gray-400">Mon-Fri from 8am to 10pm.</p>
                <a href="tel:+1234567890" className="text-primary-400 hover:underline mt-2 inline-block">+1 (555) 123-4567</a>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl border border-white/10 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <FiMapPin className="text-purple-400 text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Visit Us</h3>
                <p className="text-gray-400">Come say hello at our HQ.</p>
                <p className="text-gray-300 mt-2">123 Culinary Boulevard<br/>Food District, FD 10001</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
