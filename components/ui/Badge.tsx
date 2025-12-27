import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, className = '' }) => {
  return (
    <span className={`inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase text-gold-600 bg-gold-100/80 backdrop-blur-sm border border-gold-200 ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
