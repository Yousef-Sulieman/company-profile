import React from 'react';
import SectionHeader from '../../components/shared/SectionHeader';
import Button from '../../components/ui/Button';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-6">
        <SectionHeader subtitle={t('contact.header')} title={t('contact.title')} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
                <p className="text-lg text-gray-600 mb-12">
                    {t('contact.desc')}
                </p>

                <div className="space-y-8">
                    <div className="flex items-start">
                        <div className="w-12 h-12 bg-palm-100 text-palm-900 flex items-center justify-center shrink-0">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div className="ms-6">
                            <h4 className="font-serif text-xl text-palm-900 mb-2">{t('contact.headquarters')}</h4>
                            <p className="text-gray-600 whitespace-pre-line">{t('footer.address')}</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <div className="w-12 h-12 bg-palm-100 text-palm-900 flex items-center justify-center shrink-0">
                            <Phone className="w-6 h-6" />
                        </div>
                        <div className="ms-6">
                            <h4 className="font-serif text-xl text-palm-900 mb-2">{t('contact.phone')}</h4>
                            <p dir="ltr" className="text-gray-600 text-start">+966 11 234 5678</p>
                            <p className="text-gray-500 text-sm">Sun - Thu, 9am - 5pm AST</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <div className="w-12 h-12 bg-palm-100 text-palm-900 flex items-center justify-center shrink-0">
                            <Mail className="w-6 h-6" />
                        </div>
                        <div className="ms-6">
                            <h4 className="font-serif text-xl text-palm-900 mb-2">{t('contact.email')}</h4>
                            <p className="text-gray-600">info@alnakhla.sa</p>
                            <p className="text-gray-600">sales@alnakhla.sa</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 md:p-12 shadow-sm border border-sand-200">
                <h3 className="font-serif text-2xl text-palm-900 mb-6">{t('contact.formTitle')}</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">{t('contact.firstName')}</label>
                            <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-gold-500 transition-colors bg-transparent" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">{t('contact.lastName')}</label>
                            <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-gold-500 transition-colors bg-transparent" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">{t('contact.emailAddr')}</label>
                        <input type="email" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-gold-500 transition-colors bg-transparent" />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">{t('contact.subject')}</label>
                        <select className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-gold-500 transition-colors bg-transparent">
                            <option>General Inquiry</option>
                            <option>Wholesale / Export</option>
                            <option>Private Label</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">{t('contact.message')}</label>
                        <textarea rows={4} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-gold-500 transition-colors bg-transparent resize-none"></textarea>
                    </div>
                    <Button className="w-full">{t('contact.send')}</Button>
                </form>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
