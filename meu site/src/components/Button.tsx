import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  fullWidth = false, 
  variant = 'primary', 
  children, 
  className = '',
  ...props 
}) => {
  const baseClasses = "inline-flex items-center justify-center font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 py-4 px-8 text-lg";
  
  const variants = {
    primary: "bg-brand-600 hover:bg-brand-500 text-white shadow-brand-600/30",
    secondary: "bg-white hover:bg-gray-100 text-brand-700 border-2 border-brand-100"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
      <ArrowRight className="ml-2 h-5 w-5" />
    </motion.button>
  );
};