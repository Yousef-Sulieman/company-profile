import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../../components/shared/SectionHeader';
import { STATS } from '../../constants';
import { useLanguage } from '../../context/LanguageContext';

const AboutPage: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <div className="pt-24 pb-12">
      {/* Header */}
      <div className="bg-palm-900 py-20 mb-16 text-center text-white">
        <div className="container mx-auto px-6">
          <h1 className="font-serif text-5xl md:text-6xl mb-4">{t('about.header')}</h1>
          <p className="text-gold-400 tracking-widest uppercase">{t('about.headerSub')}</p>
        </div>
      </div>

      <div className="container mx-auto px-6">
        {/* Vision/Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
           <div className="prose prose-lg text-gray-600">
              <h3 className="text-palm-900 font-serif text-2xl mb-4">{t('about.legacyTitle')}</h3>
              <p>{t('about.legacyText1')}</p>
              <p>{t('about.legacyText2')}</p>
           </div>
           <div className="bg-sand-100 p-10 border-l-4 rtl:border-l-0 rtl:border-r-4 border-gold-400">
              <h4 className="font-serif text-xl text-palm-900 mb-4">{t('about.visionTitle')}</h4>
              <p className="text-gray-600 italic mb-8">
                {t('about.visionText')}
              </p>
              <h4 className="font-serif text-xl text-palm-900 mb-4">{t('about.missionTitle')}</h4>
              <p className="text-gray-600 italic">
                {t('about.missionText')}
              </p>
           </div>
        </div>

        {/* Stats */}
        <div className="py-16 border-y border-sand-200 mb-24">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {STATS.map((stat, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="text-center"
                    >
                        <span className="block text-4xl md:text-5xl font-serif text-palm-900 mb-2">{language === 'ar' ? stat.valueAr : stat.value}</span>
                        <span className="text-sm uppercase tracking-widest text-gold-600">{language === 'ar' ? stat.labelAr : stat.label}</span>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-96">
            <div className="h-full">
                <img src="https://picsum.photos/id/409/600/800" alt="Farm" className="w-full h-full object-cover" />
            </div>
            <div className="h-full md:col-span-2">
                <img src="https://picsum.photos/id/431/1200/800" alt="Production" className="w-full h-full object-cover" />
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
