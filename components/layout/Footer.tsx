import React from 'react';
import { NavLink as RouterNavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../constants';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  
  return (
    <footer className="bg-palm-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6">
              <h2 className="font-serif text-2xl font-bold mb-1">{language === 'ar' ? 'النخلة' : 'AL-NAKHLA'}</h2>
              <p className="text-xs text-gold-400 tracking-[0.2em] uppercase">{language === 'ar' ? 'تمور فاخرة' : 'Royal Dates'}</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t('footer.desc')}
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif mb-6 text-gold-400">{t('footer.company')}</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map(link => (
                <li key={link.path}>
                  <RouterNavLink to={link.path} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {t(`nav.${link.name.toLowerCase()}`)}
                  </RouterNavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif mb-6 text-gold-400">{t('footer.contact')}</h3>
            <ul className="space-y-4">
              <li className="flex items-start text-sm text-gray-400">
                <MapPin className="w-5 h-5 me-3 shrink-0 text-gold-500" />
                <span className="whitespace-pre-line">{t('footer.address')}</span>
              </li>
              <li className="flex items-center text-sm text-gray-400">
                <Phone className="w-5 h-5 me-3 shrink-0 text-gold-500" />
                <span dir="ltr" className="text-end">+966 11 234 5678</span>
              </li>
              <li className="flex items-center text-sm text-gray-400">
                <Mail className="w-5 h-5 me-3 shrink-0 text-gold-500" />
                <span>export@alnakhla.sa</span>
              </li>
            </ul>
          </div>

          {/* Newsletter (Mock) */}
          <div>
            <h3 className="text-lg font-serif mb-6 text-gold-400">{t('footer.updates')}</h3>
            <p className="text-gray-400 text-sm mb-4">{t('footer.subscribeDesc')}</p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder={t('footer.emailPlaceholder')}
                className="bg-palm-700 border border-palm-600 text-white px-4 py-2 text-sm focus:outline-none focus:border-gold-400 transition-colors"
              />
              <button className="bg-gold-500 text-palm-900 font-semibold text-sm py-2 px-4 hover:bg-gold-400 transition-colors">
                {t('footer.subscribeBtn')}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-palm-700 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {t('footer.rights')}</p>
          <div className="flex space-x-6 rtl:space-x-reverse mt-4 md:mt-0">
            <a href="#" className="hover:text-white">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-white">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
