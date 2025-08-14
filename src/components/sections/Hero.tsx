import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "https://images.pexels.com/photos/7681583/pexels-photo-7681583.jpeg",
      title: "Collection Été 2025",
      subtitle: "Des tenues légères et colorées pour les chaudes journées"
    },
    {
      image: "https://images.pexels.com/photos/7681559/pexels-photo-7681559.jpeg",
      title: "Édition Limitée Gala",
      subtitle: "Élégance et raffinement pour les occasions spéciales"
    },
    {
      image: "https://images.pexels.com/photos/6069544/pexels-photo-6069544.jpeg",
      title: "Essentiels Quotidiens",
      subtitle: "Des basiques intemporels pour tous les jours"
    }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(interval);
  }, [slides.length]);
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };
  
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section className="relative h-screen overflow-hidden bg-pink-50">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          className="absolute inset-0 h-full w-full"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: index === currentSlide ? 1 : 0,
            scale: index === currentSlide ? 1 : 1.1,
          }}
          transition={{ 
            opacity: { duration: 1 },
            scale: { duration: 8 }
          }}
        >
          <div 
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        </motion.div>
      ))}
      
      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-start px-4 sm:px-8 md:px-16 lg:px-24">
        <div className="max-w-xl">
          {slides.map((slide, index) => (
            <div 
              key={index} 
              className={`${currentSlide === index ? 'block' : 'hidden'}`}
            >
              <motion.span 
                className="inline-block bg-pink-500 text-white px-3 py-1 mb-4 rounded-md font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: currentSlide === index ? 1 : 0, y: currentSlide === index ? 0 : 20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Nouvelle Collection
              </motion.span>
              <motion.h1 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: currentSlide === index ? 1 : 0, y: currentSlide === index ? 0 : 20 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {slide.title}
              </motion.h1>
              <motion.p 
                className="text-lg sm:text-xl text-gray-200 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: currentSlide === index ? 1 : 0, y: currentSlide === index ? 0 : 20 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                {slide.subtitle}
              </motion.p>
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: currentSlide === index ? 1 : 0, y: currentSlide === index ? 0 : 20 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <a 
                  href="#shop" 
                  className="px-6 py-3 bg-pink-500 text-white font-medium rounded-md hover:bg-pink-600 transition-colors duration-300 transform hover:scale-105"
                >
                  Découvrir
                </a>
                <a 
                  href="#collections" 
                  className="px-6 py-3 bg-transparent border border-white text-white font-medium rounded-md hover:bg-white hover:text-pink-500 transition-all duration-300 transform hover:scale-105"
                >
                  En savoir plus
                </a>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/30 hover:bg-white/50 text-white transition-colors duration-300"
        aria-label="Slide précédent"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/30 hover:bg-white/50 text-white transition-colors duration-300"
        aria-label="Slide suivant"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      
      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              currentSlide === index ? 'bg-pink-500' : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Aller au slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-12 right-8 hidden md:flex flex-col items-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <span className="text-white text-sm font-medium mb-2 rotate-90 origin-center">Défiler</span>
        <motion.div 
          className="w-px h-12 bg-white"
          animate={{ 
            scaleY: [1, 0.8, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{ 
            repeat: Infinity,
            duration: 1.5,
          }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
