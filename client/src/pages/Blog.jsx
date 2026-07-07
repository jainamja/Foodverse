import { motion } from 'framer-motion';

const Blog = () => {
  const posts = [
    {
      title: "The Rise of Cloud Kitchens in 2026",
      category: "Industry Trends",
      date: "July 1, 2026",
      image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=800",
      excerpt: "How delivery-only restaurants are fundamentally changing the culinary landscape and what it means for food lovers."
    },
    {
      title: "10 Hidden Street Food Gems You Must Try",
      category: "Food Guides",
      date: "June 24, 2026",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
      excerpt: "We scoured the city to find the most authentic, mouth-watering street food vendors that are now exclusively on FoodVerse."
    },
    {
      title: "Understanding the Vegan & Millet Revolution",
      category: "Health & Diet",
      date: "June 15, 2026",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
      excerpt: "Exploring the massive surge in sustainable dining and how to find the best plant-based options on our platform."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text text-center">The FoodVerse Blog</h1>
        <p className="text-gray-400 text-center mb-12 text-lg">Stories, guides, and trends from the culinary world.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden border border-white/10 group cursor-pointer hover:border-primary-500/50 transition-colors"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-primary-400 bg-primary-400/10 px-3 py-1 rounded-full">{post.category}</span>
                  <span className="text-xs text-gray-500">{post.date}</span>
                </div>
                <h2 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{post.title}</h2>
                <p className="text-gray-400 text-sm leading-relaxed">{post.excerpt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
