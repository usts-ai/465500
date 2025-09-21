import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

interface Testimonial {
  id: number;
  name: string;
  company: string;
  image: string;
  content: string;
  rating: number;
}

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Marie Laurent",
      company: "Biolife Nutrition",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1587&q=80",
      content: "L'équipe de NovaStudio a complètement transformé notre identité de marque. Notre nouveau logo et notre site web ont considérablement augmenté notre notoriété et nos ventes en ligne.",
      rating: 5
    },
    {
      id: 2,
      name: "Thomas Dubois",
      company: "Archiform Design",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1587&q=80",
      content: "La refonte de notre identité visuelle a dépassé toutes nos attentes. Professionnels, créatifs et à l'écoute, ils ont su capturer l'essence de notre entreprise d'architecture.",
      rating: 5
    },
    {
      id: 3,
      name: "Sophie Moreau",
      company: "Élixir Cosmétiques",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1588&q=80",
      content: "Le design de packaging réalisé pour notre gamme de produits cosmétiques est époustouflant. Nos clients adorent et notre marque se distingue désormais des concurrents sur les étagères.",
      rating: 5
    }
  ];

  const handlePrevious = () => {
    setCurrentIndex(prevIndex => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex(prevIndex => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const currentTestimonial = testimonials[currentIndex];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            whileInView={{ 
              scale: [1, 1.05, 1],
              transition: { duration: 0.8 }
            }}
            viewport={{ once: true }}
          >
            Ce que disent nos <span className="text-blue-600">Clients</span>
          </motion.h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            Découvrez les témoignages de nos clients et comment nous avons contribué à la réussite de leurs projets.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="bg-white rounded-xl shadow-xl p-8 md:p-12 relative"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="absolute top-8 left-8 text-blue-500 opacity-20">
              <FaQuoteLeft size={60} />
            </div>

            <motion.div
              key={currentTestimonial.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="w-32 h-32 flex-shrink-0">
                <motion.img 
                  src={currentTestimonial.image} 
                  alt={currentTestimonial.name}
                  className="w-32 h-32 object-cover rounded-full shadow-md border-4 border-white"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              
              <div className="flex-1">
                <div className="flex gap-1 mb-3">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 text-lg italic mb-6">{currentTestimonial.content}</p>
                
                <div>
                  <h4 className="font-bold text-lg">{currentTestimonial.name}</h4>
                  <p className="text-gray-500">{currentTestimonial.company}</p>
                </div>
              </div>
            </motion.div>

            <div className="flex justify-center gap-3 mt-10">
              {testimonials.map((_, index) => (
                <button 
                  key={index}
                  className={`w-3 h-3 rounded-full ${index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'}`}
                  onClick={() => setCurrentIndex(index)}
                ></button>
              ))}
            </div>

            <div className="flex justify-between mt-8">
              <motion.button 
                onClick={handlePrevious}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-3 rounded-full"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </motion.button>
              
              <motion.button 
                onClick={handleNext}
                className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
