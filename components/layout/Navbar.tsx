import React, { useState, useEffect } from 'react';
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { NAV_LINKS } from '../../constants';
import { useLanguage } from '../../context/LanguageContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <RouterNavLink to="/" className="flex items-center gap-2 z-50">
            <div className={`h-8 w-8 md:h-10 md:w-10 rounded-full border-2 flex items-center justify-center ${isScrolled ? 'border-palm-500' : 'border-white'}`}>
                <span className={`font-serif font-bold ${isScrolled ? 'text-palm-500' : 'text-white'}`}>
                  {language === 'ar' ? 'ن' : 'N'}
                </span>
            </div>
            <div className="flex flex-col">
                <span className={`font-serif text-lg md:text-xl font-bold tracking-wide leading-none ${isScrolled ? 'text-palm-900' : 'text-white'}`}>
                {language === 'ar' ? 'النخلة' : 'AL-NAKHLA'}
                </span>
                <span className={`text-[10px] md:text-xs tracking-[0.2em] uppercase ${isScrolled ? 'text-gold-600' : 'text-gray-200'}`}>
                {language === 'ar' ? 'تمور فاخرة' : 'Royal Dates'}
                </span>
            </div>
          </RouterNavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {NAV_LINKS.map((link) => (
              <RouterNavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors duration-300 relative group ${
                    isScrolled 
                        ? (isActive ? 'text-palm-500' : 'text-gray-600 hover:text-palm-500') 
                        : (isActive ? 'text-white' : 'text-gray-200 hover:text-white')
                  }`
                }
              >
                {t(`nav.${link.name.toLowerCase()}`)}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gold-400 transition-all duration-300 group-hover:w-full"></span>
              </RouterNavLink>
            ))}
            
            <button 
              onClick={toggleLanguage}
              className={`flex items-center gap-2 text-xs font-medium uppercase tracking-wider px-4 py-2 border rounded-none transition-all ${
                isScrolled 
                ? 'border-palm-900 text-palm-900 hover:bg-palm-900 hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-palm-900'
            }`}>
              <Globe className="w-3 h-3" />
              <span>{t('nav.lang')}</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-palm-900' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-palm-900' : 'text-white'}`} />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: language === 'ar' ? '-100%' : '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: language === 'ar' ? '-100%' : '100%' }}
            className="fixed inset-0 z-40 bg-palm-900 flex items-center justify-center md:hidden"
          >
            <div className="flex flex-col items-center space-y-8">
              {NAV_LINKS.map((link) => (
                <RouterNavLink
                  key={link.path}
                  to={link.path}
                  className="text-2xl font-serif text-white hover:text-gold-400 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                   {t(`nav.${link.name.toLowerCase()}`)}
                </RouterNavLink>
              ))}
              <div className="w-12 h-0.5 bg-gold-400 opacity-50"></div>
              <button onClick={toggleLanguage} className="text-white hover:text-gold-400 font-medium text-lg">
                {t('nav.lang')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
