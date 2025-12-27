import React from 'react';
import SectionHeader from '../../components/shared/SectionHeader';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const ExportPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-6">
        <SectionHeader subtitle={t('export.header')} title={t('export.title')} />
        
        {/* Map Visualization (Abstract) */}
        <div className="bg-palm-900 w-full aspect-[2/1] rounded-sm relative mb-16 overflow-hidden flex items-center justify-center">
            {/* Abstract World Map Placeholder */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-cover bg-center bg-no-repeat"></div>
            <div className="z-10 text-center">
                <h3 className="text-4xl md:text-6xl font-serif text-white mb-4">{t('export.mapTitle')}</h3>
                <p className="text-gold-400 tracking-widest uppercase">{t('export.mapSub')}</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center mb-16">
            <div className="p-8 border border-sand-200 hover:border-gold-200 transition-colors">
                <h4 className="font-serif text-xl mb-4 text-palm-900">{t('export.bulkTitle')}</h4>
                <p className="text-gray-600 text-sm">{t('export.bulkDesc')}</p>
            </div>
            <div className="p-8 border border-sand-200 hover:border-gold-200 transition-colors">
                <h4 className="font-serif text-xl mb-4 text-palm-900">{t('export.privateTitle')}</h4>
                <p className="text-gray-600 text-sm">{t('export.privateDesc')}</p>
            </div>
            <div className="p-8 border border-sand-200 hover:border-gold-200 transition-colors">
                <h4 className="font-serif text-xl mb-4 text-palm-900">{t('export.coldTitle')}</h4>
                <p className="text-gray-600 text-sm">{t('export.coldDesc')}</p>
            </div>
        </div>

        <div className="bg-gold-100 p-12 text-center">
            <h3 className="font-serif text-2xl text-palm-900 mb-4">{t('export.importTitle')}</h3>
            <p className="text-gray-700 mb-8 max-w-2xl mx-auto">{t('export.importDesc')}</p>
            <Link to="/contact">
                <Button>{t('export.importBtn')}</Button>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default ExportPage;
