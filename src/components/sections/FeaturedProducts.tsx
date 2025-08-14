import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { products, Product } from '../../data/products';

const FeaturedProducts: React.FC = () => {
  const [hoveredProductId, setHoveredProductId] = useState<number | null>(null);
  
  const featuredProducts = products.filter(product => product.bestSeller || product.newArrival);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 12 }
    }
  };
  
  const renderProductBadge = (product: Product) => {
    if (product.bestSeller) {
      return (
        <div className="absolute top-2 left-2 bg-yellow-500 text-xs font-bold uppercase text-white px-2 py-1 rounded-md z-10">
          Meilleure vente
        </div>
      );
    } else if (product.newArrival) {
      return (
        <div className="absolute top-2 left-2 bg-pink-500 text-xs font-bold uppercase text-white px-2 py-1 rounded-md z-10">
          Nouveauté
        </div>
      );
    }
    return null;
  };

  return (
    <section id="shop" className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Nos produits phares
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
            Découvrez notre sélection des articles les plus appréciés et des dernières nouveautés pour habiller vos poupées avec style.
          </motion.p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {featuredProducts.map((product) => (
            <motion.div 
              key={product.id}
              className="group relative"
              variants={itemVariants}
              onMouseEnter={() => setHoveredProductId(product.id)}
              onMouseLeave={() => setHoveredProductId(null)}
            >
              {renderProductBadge(product)}
              
              <div className="relative overflow-hidden rounded-lg aspect-square">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                
                <div className={`absolute inset-0 bg-black bg-opacity-20 transition-opacity duration-300 ${hoveredProductId === product.id ? 'opacity-100' : 'opacity-0'}`} />
                
                {/* Quick action buttons */}
                <div className={`absolute bottom-4 left-0 right-0 flex justify-center space-x-2 transition-all duration-300 ${hoveredProductId === product.id ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <button 
                    className="p-2 rounded-full bg-white hover:bg-pink-500 hover:text-white text-gray-800 transition-colors duration-300"
                    aria-label="Aperçu rapide"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button 
                    className="p-2 rounded-full bg-white hover:bg-pink-500 hover:text-white text-gray-800 transition-colors duration-300"
                    aria-label="Ajouter aux favoris"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                  <button 
                    className="p-2 rounded-full bg-pink-500 hover:bg-pink-600 text-white transition-colors duration-300"
                    aria-label="Ajouter au panier"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="mt-4">
                <h3 className="text-lg font-semibold mb-1 text-gray-800">
                  {product.name}
                </h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {Array(5).fill(0).map((_, i) => (
                      <svg 
                        key={i} 
                        xmlns="http://www.w3.org/2000/svg" 
                        className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                        viewBox="0 0 20 20" 
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-gray-500 text-sm ml-1">({product.reviews})</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg text-gray-800">{product.price.toFixed(2)} €</span>
                  <button 
                    className="text-pink-500 hover:text-pink-600 transition-colors duration-300 flex items-center gap-1 text-sm font-medium"
                  >
                    <span>Voir détails</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-12 text-center">
          <motion.button 
            className="px-6 py-3 bg-pink-500 text-white font-medium rounded-md hover:bg-pink-600 transition-colors duration-300 transform hover:scale-105"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Voir tous les produits
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
