import React from 'react';
import { motion } from 'framer-motion';
import { FaPalette, FaLaptopCode, FaBoxOpen, FaBullhorn } from 'react-icons/fa';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, index }) => {
  return (
    <motion.div
      className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -10,
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }}
    >
      <motion.div 
        className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-6 mx-auto"
        whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        {icon}
      </motion.div>
      <h3 className="text-xl font-bold text-center mb-3">{title}</h3>
      <p className="text-gray-600 text-center">{description}</p>
    </motion.div>
  );
};

const Services: React.FC = () => {
  const services = [
    {
      icon: <FaPalette size={32} />,
      title: "Identité Visuelle",
      description: "Création de logos, chartes graphiques et éléments visuels qui capturent l'essence de votre marque."
    },
    {
      icon: <FaLaptopCode size={32} />,
      title: "Site Internet",
      description: "Conception de sites web responsifs, modernes et optimisés pour convertir vos visiteurs en clients."
    },
    {
      icon: <FaBoxOpen size={32} />,
      title: "Design Packaging",
      description: "Création d'emballages attrayants qui se démarquent sur les étagères et renforcent votre image de marque."
    },
    {
      icon: <FaBullhorn size={32} />,
      title: "Marketing Digital",
      description: "Stratégies de communication efficaces pour accroître votre visibilité en ligne et engager votre audience."
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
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
            Nos <span className="text-blue-600">Services</span>
          </motion.h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            Nous proposons un éventail complet de solutions pour donner vie à votre marque,
            de la création d'identité visuelle au développement web et au design de packaging.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
