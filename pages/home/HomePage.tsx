import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/shared/SectionHeader';
import ProductCard from '../../components/product/ProductCard';
import { PRODUCTS, VALUE_PROPS } from '../../constants';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
            {/* Using a nature image that resembles a palm grove/oasis */}
          <img 
            src="https://picsum.photos/id/409/1920/1080" 
            alt="Saudi Palm Farm" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-palm-900/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-palm-900 via-transparent to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full container mx-auto px-6 flex flex-col justify-center items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-gold-400 tracking-[0.3em] uppercase text-sm md:text-base mb-4 font-semibold">
              {t('hero.subtitle')}
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight">
              {t('hero.title1')} <br/><span className="italic text-gold-100">{t('hero.title2')}</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
              {t('hero.desc')}
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button>{t('hero.ctaPrimary')}</Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" className="text-white border-white hover:bg-white hover:text-palm-900">
                  {t('hero.ctaSecondary')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro / Heritage Section */}
      <section className="py-24 bg-sand-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
                <img src="https://picsum.photos/id/220/800/600" alt="Sorting Dates" className="object-cover w-full h-full" />
              </div>
              {/* Decorative Frame */}
              <div className="absolute -bottom-6 -right-6 rtl:-left-6 rtl:right-auto w-2/3 h-2/3 border-2 border-gold-400 -z-10"></div>
            </motion.div>
            
            <div>
              <SectionHeader 
                subtitle={t('intro.subtitle')} 
                title={t('intro.title')} 
                centered={false} 
              />
              <p className="text-gray-600 leading-relaxed mb-6">
                {t('intro.text1')}
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                {t('intro.text2')}
              </p>
              <Link to="/about" className="inline-flex items-center text-palm-900 font-semibold border-b border-palm-900 pb-1 hover:text-gold-600 hover:border-gold-600 transition-colors">
                {t('intro.cta')} <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeader subtitle={t('products.subtitle')} title={t('products.title')} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/products">
              <Button variant="outline">{t('products.viewAll')}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props / Why Us */}
      <section className="py-24 bg-palm-900 text-white">
        <div className="container mx-auto px-6">
          <SectionHeader subtitle={t('whyUs.subtitle')} title={t('whyUs.title')} light />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {VALUE_PROPS.map((prop, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto bg-palm-700 rounded-full flex items-center justify-center mb-6 text-gold-400">
                  <prop.icon className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl mb-3">{language === 'ar' ? prop.titleAr : prop.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{language === 'ar' ? prop.descriptionAr : prop.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact Teaser */}
      <section className="py-24 bg-sand-100">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl text-palm-900 mb-6">{t('cta.title')}</h2>
          <p className="text-gray-600 mb-10 text-lg">
            {t('cta.desc')}
          </p>
          <Link to="/contact">
            <Button>{t('cta.button')}</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
