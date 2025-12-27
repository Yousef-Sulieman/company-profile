import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  subtitle: string;
  title: string;
  centered?: boolean;
  light?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ subtitle, title, centered = true, light = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-start'}`}>
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`block text-sm font-semibold tracking-[0.2em] uppercase mb-3 ${light ? 'text-gold-400' : 'text-gold-600'}`}
      >
        {subtitle}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`font-serif text-3xl md:text-5xl font-medium ${light ? 'text-white' : 'text-palm-900'}`}
      >
        {title}
      </motion.h2>
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className={`h-0.5 w-16 bg-gold-400 mt-6 ${centered ? 'mx-auto' : ''}`}
      />
    </div>
  );
};

export default SectionHeader;
