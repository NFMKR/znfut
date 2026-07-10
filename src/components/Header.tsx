import { Search, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SearchOverlay } from './SearchOverlay';

export function Header() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const NAV_ITEMS = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.products'), path: '/products' },
    { label: t('nav.support'), path: '/support' },
    { label: t('nav.news'), path: '/news' },
    { label: t('nav.sustainability'), path: '/sustainability' },
    { label: t('nav.about'), path: '/about' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm h-16 flex items-center ${
        isScrolled ? 'shadow-[0_1px_2px_rgb(0,0,0,0.02)]' : ''
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 flex items-center justify-between w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 cursor-pointer group">
          <img
            src="/logo.png"
            alt={t('nav.brandName')}
            className="w-10 h-10 object-contain transition-transform group-hover:scale-105 duration-300"
          />
          <span className="hidden md:inline text-xl font-bold tracking-tighter leading-none text-gray-900 ml-1">
            {t('nav.brandName')}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <div key={item.path} className="py-2">
                <Link to={item.path} className="relative text-[14px] font-medium text-gray-600 hover:text-gray-900 transition-colors group">
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-brand rounded-full"></span>
                  )}
                  {!isActive && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand rounded-full transition-all duration-300 group-hover:w-4 opacity-0 group-hover:opacity-100"></span>
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label={t('common.search')}
            className="text-gray-500 hover:text-gray-900 transition-colors p-2"
          >
            <Search className="w-4 h-4" strokeWidth={2} />
          </button>
          <LanguageSwitcher />
          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-gray-900 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col py-4 px-6 gap-2">
              {NAV_ITEMS.map((item) => (
                <Link to={item.path} key={item.path} onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between text-[15px] font-medium text-gray-600 hover:text-gray-900 py-4 border-b border-gray-50">
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
