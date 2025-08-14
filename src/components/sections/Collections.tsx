import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { featuredCollections } from '../../data/products';

const Collections: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section id="collections" className="py-16 bg-pink-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Nos collections
          </motion.h2>
          <motion.div 
            className="w-20 h-1 bg-pink-500 mx-auto mb-4"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Explorez nos collections exclusives, conçues avec passion pour sublimer vos poupées de collection.
          </motion.p>
        </div>
        
        <motion.div 
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {featuredCollections.map((collection, index) => (
            <motion.div 
              key={collection.id} 
              variants={itemVariants}
              className="group relative overflow-hidden rounded-lg"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="aspect-[4/5]">
                <img 
                  src={collection.image} 
                  alt={collection.title} 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-90 transition-opacity duration-300" />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-white text-xl md:text-2xl font-bold mb-2">{collection.title}</h3>
                <p className="text-gray-200 text-sm mb-4">{collection.description}</p>
                <motion.button 
                  className="w-fit px-4 py-2 bg-white hover:bg-pink-500 text-pink-500 hover:text-white font-medium rounded-md transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  Découvrir
                </motion.button>
              </div>
              
              {/* Decorative elements */}
              <motion.div 
                className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-70"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 * index + 0.5, duration: 0.5 }}
              />
              <motion.div 
                className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-70"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 * index + 0.5, duration: 0.5 }}
              />
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-16">
          <motion.div 
            className="relative bg-pink-600 rounded-lg overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="absolute inset-0 opacity-30">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 mix-blend-multiply" />
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="white" />
                  </pattern>
                </defs>
                <rect x="0" y="0" width="100%" height="100%" fill="url(#dotPattern)" />
              </svg>
            </div>
            
            <div className="relative py-10 px-6 md:py-16 md:px-12 flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0 text-center md:text-left">
                <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">Collection Exclusive</h3>
                <p className="text-pink-100 text-lg mb-4 max-w-xl">Inscrivez-vous pour être informé(e) du lancement de notre nouvelle collection limitée.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input 
                    type="email" 
                    placeholder="Votre email" 
                    className="px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-300 min-w-0 flex-grow"
                  />
                  <button className="bg-white hover:bg-pink-100 text-pink-600 font-bold px-6 py-3 rounded-md transition-colors duration-300 whitespace-nowrap">
                    S'inscrire
                  </button>
                </div>
              </div>
              
              <motion.img 
                src="https://images.pexels.com/photos/7681588/pexels-photo-7681588.jpeg" 
                alt="Collection Exclusive" 
                className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-lg"
                initial={{ y: 20 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 4,
                  ease: "easeInOut" 
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Collections;
