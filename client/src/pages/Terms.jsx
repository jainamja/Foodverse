import { motion } from 'framer-motion';

const Terms = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto glass p-8 md:p-12 rounded-3xl border border-white/10"
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">Terms of Service</h1>
        <p className="text-primary-400 mb-8">Last updated: July 2026</p>
        
        <div className="space-y-6 text-gray-300 leading-relaxed text-sm md:text-base">
          <p>
            Please read these terms and conditions carefully before using Our Service.
          </p>
          
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the FoodVerse platform, you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.
          </p>
          
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">2. User Accounts</h2>
          <p>
            When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8 mb-4">3. Ordering and Delivery</h2>
          <p>
            All orders placed through the platform are subject to restaurant availability. Delivery times provided are estimates and may vary due to traffic, weather, or restaurant preparation times.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8 mb-4">4. Payments and Refunds</h2>
          <p>
            Payments are processed securely. Refunds are evaluated on a case-by-case basis in accordance with our refund policy. Food quality issues must be reported within 24 hours of delivery.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Terms;
