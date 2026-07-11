import { Search, Menu, X, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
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
  description?: string;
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
      description: t('nav.solutions.desc'),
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
      description: t('nav.rdSubs.desc'),
      children: [
        { label: t('nav.rdSubs.vppPlatform'), path: '/rd/vpp-platform' },
        { label: t('nav.rdSubs.aiEnergyBrain'), path: '/rd/ai-energy-brain' },
        { label: t('nav.rdSubs.tradingPlatform'), path: '/rd/trading-platform' },
        { label: t('nav.rdSubs.zeroCarbonPlatform'), path: '/rd/zero-carbon-platform' },
        { label: t('nav.rdSubs.omMonitoring'), path: '/rd/om-monitoring' },
      ],
    },
    {
      label: t('nav.service'),
      path: '/service',
      description: t('nav.serviceSubs.desc'),
      children: [{ label: t('nav.serviceSubs.complaint'), path: '/service/complaint' }],
    },
    {
      label: t('nav.news'),
      path: '/news',
      description: t('nav.newsSubs.desc'),
      children: [
        { label: t('nav.newsSubs.company'), path: '/news?category=company' },
        { label: t('nav.newsSubs.industry'), path: '/news?category=industry' },
        { label: t('nav.newsSubs.project'), path: '/news?category=project' },
        { label: t('nav.newsSubs.policy'), path: '/news?category=policy' },
      ],
    },
    {
      label: t('nav.about'),
      path: '/about',
      description: t('nav.aboutSubs.desc'),
      children: [
        { label: t('nav.aboutSubs.story'), path: '/about#story' },
        { label: t('nav.aboutSubs.vision'), path: '/about#vision' },
        { label: t('nav.aboutSubs.values'), path: '/about#values' },
        { label: t('nav.aboutSubs.mission'), path: '/about#mission' },
        { label: t('nav.aboutSubs.timeline'), path: '/about#timeline' },
      ],
    },
    { label: t('nav.contact'), path: '/contact' },
    {
      label: t('nav.mall'),
      path: '/mall',
      description: t('nav.mallSubs.desc'),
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white h-20 flex items-center ${
        isScrolled ? 'shadow-[0_1px_2px_rgb(0,0,0,0.02)]' : ''
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 flex items-center justify-between w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center cursor-pointer group">
          <img
            src="/logonav.png"
            alt={t('nav.brandName')}
            className="h-10 object-contain transition-transform group-hover:scale-105 duration-300"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            const hasChildren = !!item.children?.length;
            return (
              <div key={item.path} className="relative group py-2">
                <Link
                  to={item.path}
                  className={`relative flex items-center gap-1 text-[15px] font-medium transition-colors group ${
                    active ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-brand rounded-full"></span>
                  )}
                  {!active && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand rounded-full transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100"></span>
                  )}
                </Link>
                {hasChildren && (
                  <div className="fixed left-0 right-0 top-20 z-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out">
                    <div className="bg-white border-t border-gray-100 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.12)]">
                      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-14">
                        <div className="grid grid-cols-12 gap-10 lg:gap-14">
                          <div className="col-span-12 lg:col-span-4 flex flex-col justify-between lg:border-r lg:border-gray-100 lg:pr-10">
                            <div>
                              <p className="text-[11px] font-medium tracking-widest uppercase text-gray-400 mb-3">
                                {t('common.viewAll')}
                              </p>
                              <h3 className="text-3xl font-medium text-gray-900 mb-4 tracking-tight">
                                {item.label}
                              </h3>
                              <p className="text-[14px] text-gray-500 leading-relaxed font-light">
                                {item.description}
                              </p>
                            </div>
                            <Link
                              to={item.path}
                              className="inline-flex items-center gap-2 text-[13px] font-medium text-gray-900 hover:text-brand transition-colors mt-8 group/link"
                            >
                              {t('common.viewAll')}
                              <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                            </Link>
                          </div>

                          <div className="col-span-12 lg:col-span-8">
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                              {item.children!.map((child) => (
                                <Link
                                  key={child.path}
                                  to={child.path}
                                  className="group/item flex items-start justify-between p-5 border border-gray-100 hover:border-gray-200 hover:bg-gray-50/50 transition-all duration-200"
                                >
                                  <div>
                                    <div className="text-[15px] font-medium text-gray-900 mb-2 group-hover/item:text-brand transition-colors">
                                      {child.label}
                                    </div>
                                    <div className="text-[12px] text-gray-400 font-light">
                                      {t('common.learnMore')}
                                    </div>
                                  </div>
                                  <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover/item:text-brand transition-colors shrink-0 mt-0.5" />
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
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
