import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = 'px-8 py-3 font-medium transition-all duration-300 tracking-wide text-sm md:text-base';
  
  const variants = {
    primary: 'bg-palm-500 text-white hover:bg-palm-700 border border-transparent shadow-lg hover:shadow-xl',
    outline: 'bg-transparent text-palm-900 border border-palm-900 hover:bg-palm-900 hover:text-white',
    ghost: 'bg-transparent text-white hover:text-gold-400',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
