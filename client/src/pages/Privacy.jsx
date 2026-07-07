import { motion } from 'framer-motion';

const Privacy = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto glass p-8 md:p-12 rounded-3xl border border-white/10"
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">Privacy Policy</h1>
        <p className="text-primary-400 mb-8">Last updated: July 2026</p>
        
        <div className="space-y-6 text-gray-300 leading-relaxed text-sm md:text-base">
          <p>
            At FoodVerse, accessible from foodverse.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by FoodVerse and how we use it.
          </p>
          
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">1. Information We Collect</h2>
          <p>
            The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information. This includes your name, email address, phone number, and delivery addresses.
          </p>
          
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">2. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide, operate, and maintain our website and delivery service</li>
            <li>Improve, personalize, and expand our platform</li>
            <li>Understand and analyze how you use our app to improve user experience</li>
            <li>Develop new products, services, features, and functionality</li>
            <li>Communicate with you for customer service and order updates</li>
          </ul>

          <h2 className="text-xl font-semibold text-white mt-8 mb-4">3. Data Security</h2>
          <p>
            We take data security seriously. All transactions are encrypted, and we employ industry-standard protocols to ensure your data is protected against unauthorized access.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Privacy;
