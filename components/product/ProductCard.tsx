import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import Badge from '../ui/Badge';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { language, t } = useLanguage();
  
  return (
    <motion.div 
      className="group relative bg-white border border-sand-100 hover:border-gold-200 transition-colors duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-sand-100">
        <img 
          src={product.image} 
          alt={language === 'ar' ? product.nameAr : product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 start-4">
          <Badge>{language === 'ar' ? product.categoryAr : product.category}</Badge>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-baseline mb-2">
          <h3 className="text-xl font-serif text-palm-900">{language === 'ar' ? product.nameAr : product.name}</h3>
          {/* In Arabic mode, we can show English name as secondary, and vice versa if needed, or just remove secondary */}
          <span className="text-sm font-serif text-gold-600 font-medium">{language === 'ar' ? product.name : product.arabicName}</span>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-2">
          {language === 'ar' ? product.descriptionAr : product.description}
        </p>
        
        <button className="flex items-center text-xs font-semibold tracking-widest uppercase text-palm-900 group-hover:text-gold-600 transition-colors">
          {t('products.viewDetails')}
          <ArrowRight className="w-4 h-4 ms-2 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180" />
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
