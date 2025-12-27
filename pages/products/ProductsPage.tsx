import React from 'react';
import SectionHeader from '../../components/shared/SectionHeader';
import ProductCard from '../../components/product/ProductCard';
import { PRODUCTS } from '../../constants';
import { useLanguage } from '../../context/LanguageContext';

const ProductsPage: React.FC = () => {
  const { t, language } = useLanguage();

  // Mock categories translation
  const categories = language === 'ar' 
    ? ['الكل', 'فاخر', 'عضوي', 'محشي', 'عجينة']
    : ['All', 'Premium', 'Organic', 'Stuffed', 'Paste'];

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <SectionHeader subtitle={t('products.subtitle')} title={t('products.title')} />
        
        {/* Filter/Categories Mockup */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center md:justify-start">
            {categories.map((cat, idx) => (
                <button 
                    key={cat}
                    className={`px-6 py-2 rounded-none text-sm uppercase tracking-wider transition-colors ${idx === 0 ? 'bg-palm-900 text-white' : 'bg-sand-100 text-gray-600 hover:bg-gold-100'}`}
                >
                    {cat}
                </button>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {/* Repeating products to simulate a larger catalog */}
            {PRODUCTS.map((product) => (
              <ProductCard key={`${product.id}-dup`} product={{...product, id: `${product.id}-dup`, name: `${product.name} (Box)`}} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
