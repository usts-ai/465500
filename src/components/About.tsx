import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="à propos" className="py-20 bg-gradient-to-br from-blue-900 to-indigo-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative h-[500px] w-full overflow-hidden rounded-lg">
              <motion.img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Notre équipe" 
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              />
              
              {/* Floating card */}
              <motion.div 
                className="absolute -bottom-10 -right-10 bg-white text-blue-800 p-6 rounded-lg shadow-xl max-w-xs"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" 
                }}
              >
                <h3 className="font-bold text-lg mb-2">Notre mission</h3>
                <p className="text-gray-700">
                  Créer des identités de marque uniques et mémorables qui permettent à nos clients de se démarquer dans leur secteur.
                </p>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Content side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="inline-block">
              <span className="bg-blue-500/30 text-blue-200 px-4 py-1 rounded-full text-sm font-medium mb-6 inline-block">
                À propos de nous
              </span>
            </motion.div>
            
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              Nous donnons vie à votre <span className="text-blue-300">identité visuelle</span>
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="text-gray-200 mb-6"
            >
              NOVASTUDIO est une agence créative spécialisée dans la conception d'identités visuelles percutantes, 
              de sites web innovants et de designs de packaging qui font la différence sur le marché.
            </motion.p>
            
            <motion.p 
              variants={itemVariants}
              className="text-gray-200 mb-8"
            >
              Notre approche combine créativité artistique et stratégie marketing pour créer des expériences 
              de marque cohérentes et mémorables qui connectent les entreprises à leur public cible.
            </motion.p>
            
            <div className="grid grid-cols-2 gap-6">
              <motion.div 
                variants={itemVariants}
                className="bg-white/10 p-4 rounded-lg backdrop-blur-sm"
                whileHover={{ y: -5 }}
              >
                <h3 className="font-bold text-xl mb-2">10+</h3>
                <p className="text-blue-200">Années d'expérience</p>
              </motion.div>
              
              <motion.div 
                variants={itemVariants} 
                className="bg-white/10 p-4 rounded-lg backdrop-blur-sm"
                whileHover={{ y: -5 }}
              >
                <h3 className="font-bold text-xl mb-2">200+</h3>
                <p className="text-blue-200">Projets réalisés</p>
              </motion.div>
              
              <motion.div 
                variants={itemVariants} 
                className="bg-white/10 p-4 rounded-lg backdrop-blur-sm"
                whileHover={{ y: -5 }}
              >
                <h3 className="font-bold text-xl mb-2">15+</h3>
                <p className="text-blue-200">Experts passionnés</p>
              </motion.div>
              
              <motion.div 
                variants={itemVariants} 
                className="bg-white/10 p-4 rounded-lg backdrop-blur-sm"
                whileHover={{ y: -5 }}
              >
                <h3 className="font-bold text-xl mb-2">98%</h3>
                <p className="text-blue-200">Clients satisfaits</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
