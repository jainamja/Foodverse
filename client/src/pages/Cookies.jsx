import { motion } from 'framer-motion';

const Cookies = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto glass p-8 md:p-12 rounded-3xl border border-white/10"
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">Cookie Policy</h1>
        <p className="text-primary-400 mb-8">Last updated: July 2026</p>
        
        <div className="space-y-6 text-gray-300 leading-relaxed text-sm md:text-base">
          <p>
            This is the Cookie Policy for FoodVerse, accessible from foodverse.com.
          </p>
          
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">What Are Cookies</h2>
          <p>
            As is common practice with almost all professional websites, this site uses cookies, which are tiny files that are downloaded to your computer, to improve your experience. This page describes what information they gather, how we use it and why we sometimes need to store these cookies.
          </p>
          
          <h2 className="text-xl font-semibold text-white mt-8 mb-4">How We Use Cookies</h2>
          <p>
            We use cookies for a variety of reasons detailed below. Unfortunately, in most cases, there are no industry standard options for disabling cookies without completely disabling the functionality and features they add to this site.
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li><strong>Account related cookies:</strong> If you create an account with us then we will use cookies for the management of the signup process and general administration.</li>
            <li><strong>Login related cookies:</strong> We use cookies when you are logged in so that we can remember this fact.</li>
            <li><strong>Site preferences cookies:</strong> In order to provide you with a great experience, we provide the functionality to set your preferences (like the Veg/Non-Veg filter) and store them via local storage and cookies.</li>
          </ul>

          <h2 className="text-xl font-semibold text-white mt-8 mb-4">Disabling Cookies</h2>
          <p>
            You can prevent the setting of cookies by adjusting the settings on your browser. Be aware that disabling cookies will affect the functionality of this and many other websites that you visit.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Cookies;
