import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto glass p-8 md:p-12 rounded-3xl border border-white/10"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">About FoodVerse</h1>
        
        <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
          <p>
            Welcome to FoodVerse, the ultimate destination for culinary exploration. Born from a passion for bringing the world's most authentic and diverse flavors directly to your doorstep, FoodVerse is more than just a food delivery platform—it's a global dining experience.
          </p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Our Mission</h2>
          <p>
            Our mission is simple: to connect food lovers with the finest restaurants, hidden gems, and street food legends in their city. We believe that great food has the power to bring people together, transcend borders, and create unforgettable memories.
          </p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Why Choose Us?</h2>
          <ul className="list-disc pl-6 space-y-3">
            <li><strong className="text-white">Unmatched Variety:</strong> From local Indian delicacies to international gourmet cuisines, we offer an unparalleled selection of over 50,000 dishes.</li>
            <li><strong className="text-white">Lightning Fast Delivery:</strong> Our advanced logistics ensure your food arrives piping hot and perfectly fresh.</li>
            <li><strong className="text-white">Premium Experience:</strong> A seamless, futuristic app interface designed to make ordering an absolute joy.</li>
            <li><strong className="text-white">Dietary Filters:</strong> The industry's most robust Veg, Egg, and Non-Veg filtering system.</li>
          </ul>

          <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
            <h3 className="text-xl font-bold text-white mb-2">Join the FoodVerse Community</h3>
            <p className="text-sm">Experience the future of food delivery today.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
