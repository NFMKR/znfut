import { Search, Menu, X, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SearchOverlay } from './SearchOverlay';

interface NavChild {
  label: string;
  path: string;
}

interface NavItem {
  label: string;
  path: string;
  children?: NavChild[];
}

export function Header() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const location = useLocation();

  const NAV_ITEMS: NavItem[] = [
    { label: t('nav.home'), path: '/' },
    {
      label: t('nav.products'),
      path: '/solutions',
      children: [
        { label: t('nav.solutions.electricitySales'), path: '/solutions/electricity-sales' },
        { label: t('nav.solutions.greenCertificate'), path: '/solutions/green-certificate' },
        { label: t('nav.solutions.zeroCarbonFactory'), path: '/solutions/zero-carbon-factory' },
        { label: t('nav.solutions.virtualPowerPlant'), path: '/solutions/virtual-power-plant' },
        { label: t('nav.solutions.powerOm'), path: '/solutions/power-om' },
        { label: t('nav.solutions.newEnergy'), path: '/solutions/new-energy' },
      ],
    },
    {
      label: t('nav.rd'),
      path: '/rd',
      children: [{ label: t('nav.rdSubs.vppPlatform'), path: '/rd/vpp-platform' }],
    },
    {
      label: t('nav.service'),
      path: '/service',
      children: [{ label: t('nav.serviceSubs.complaint'), path: '/service/complaint' }],
    },
    {
      label: t('nav.news'),
      path: '/news',
      children: [
        { label: t('nav.newsSubs.company'), path: '/news?category=company' },
        { label: t('nav.newsSubs.policy'), path: '/news?category=policy' },
      ],
    },
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.contact'), path: '/contact' },
    {
      label: t('nav.mall'),
      path: '/mall',
      children: [{ label: t('nav.mallSubs.shanghaiRetail'), path: '/mall/shanghai-retail' }],
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setExpandedMobile(null);
  }, [location.pathname, location.search]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const toggleMobileChild = (path: string) => {
    setExpandedMobile((prev) => (prev === path ? null : path));
  };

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
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            const hasChildren = !!item.children?.length;
            return (
              <div key={item.path} className="relative group py-2">
                <Link
                  to={item.path}
                  className={`relative flex items-center gap-1 text-[13px] font-medium transition-colors group ${
                    active ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                  {hasChildren && (
                    <ChevronDown className="w-3 h-3 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  )}
                  {active && (
                    <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-brand rounded-full"></span>
                  )}
                  {!active && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand rounded-full transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100"></span>
                  )}
                </Link>
                {hasChildren && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="bg-white shadow-lg border border-gray-100 rounded-sm py-2 min-w-[220px]">
                      {item.children!.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-5 py-2.5 text-[13px] text-gray-600 hover:text-gray-900 hover:bg-gray-50 whitespace-nowrap transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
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
            <div className="flex flex-col py-2 px-6">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.path);
                const hasChildren = !!item.children?.length;
                const expanded = expandedMobile === item.path;
                return (
                  <div key={item.path} className="border-b border-gray-50 last:border-0">
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.path}
                        onClick={() => !hasChildren && setMobileMenuOpen(false)}
                        className={`flex-1 py-4 text-[15px] font-medium ${
                          active ? 'text-gray-900' : 'text-gray-600'
                        }`}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          onClick={() => toggleMobileChild(item.path)}
                          className="p-2 text-gray-500"
                          aria-label="toggle submenu"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              expanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && expanded && (
                      <div className="pb-3 pl-4 flex flex-col gap-1">
                        {item.children!.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="py-2 text-[14px] text-gray-500 hover:text-gray-900"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
