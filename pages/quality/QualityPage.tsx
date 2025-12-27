import React from 'react';
import SectionHeader from '../../components/shared/SectionHeader';
import { CheckCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../utils/translations';

const QualityPage: React.FC = () => {
  const { t, language } = useLanguage();
  
  // Cast to specific type to access arrays
  const steps = (translations[language] as any).quality.steps;
  const certs = (translations[language] as any).quality.certs;

  return (
    <div className="pt-24 pb-24">
       <div className="container mx-auto px-6">
            <SectionHeader subtitle={t('quality.header')} title={t('quality.title')} />

            {/* Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
                <div>
                    <h3 className="text-3xl font-serif text-palm-900 mb-6">{t('quality.certTitle')}</h3>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                        {t('quality.certText')}
                    </p>
                    <ul className="space-y-4">
                        {certs.map((cert: string) => (
                            <li key={cert} className="flex items-center text-palm-900 font-medium">
                                <CheckCircle className="w-5 h-5 text-gold-500 me-3" />
                                {cert}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <img src="https://picsum.photos/id/292/400/500" className="w-full h-64 object-cover" alt="Lab" />
                    <img src="https://picsum.photos/id/392/400/500" className="w-full h-64 object-cover mt-8" alt="Inspection" />
                </div>
            </div>

            {/* Process Timeline */}
            <div className="bg-sand-100 p-12">
                <h3 className="text-2xl font-serif text-center mb-12 text-palm-900">{t('quality.timelineTitle')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {steps.map((step: any, idx: number) => (
                        <div key={idx} className="relative">
                            <div className="text-6xl font-serif text-gold-200 absolute -top-8 -left-4 rtl:-left-auto rtl:-right-4 -z-10">{idx + 1}</div>
                            <h4 className="text-lg font-bold text-palm-900 mb-3">{step.title}</h4>
                            <p className="text-sm text-gray-600">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
       </div>
    </div>
  );
};

export default QualityPage;
