import { Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState, type ReactNode } from 'react';

interface FooterLink {
  label: string;
  to: string;
}

interface SocialAccount {
  key: string;
  label: string;
  qr: string;
  icon: ReactNode;
}

const WechatWorkIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M9.5 4C5.9 4 3 6.5 3 9.5c0 1.7.9 3.2 2.3 4.2l-.5 1.5 1.8-.9c.7.2 1.4.3 2.2.3h.3c0-.3-.1-.6-.1-1 0-2.5 2.4-4.6 5.4-4.6h.3C13.8 5.7 11.9 4 9.5 4zM7 7.5c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9zm4.8 0c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9zm4.9 3.4c-2.8 0-5.1 1.9-5.1 4.2 0 2.3 2.3 4.2 5.1 4.2.6 0 1.1-.1 1.7-.2l1.4.7-.4-1.2c1-.7 1.6-1.8 1.6-2.9 0-2.3-2.3-4.2-5.1-4.2zm-2.2 2.4c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7zm4.4 0c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z" />
  </svg>
);

const WechatIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v16l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 11H6v-2h12v2zm0-4H6V7h12v2z" />
  </svg>
);

const ChannelIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10.5l-6 3.5c-.5.3-1.1 0-1.1-.6V7.6c0-.6.6-.9 1.1-.6l6 3.5c.5.3.5 1.1 0 1.4z" />
  </svg>
);

const DouyinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export function Footer() {
  const { t } = useTranslation();
  const [activeQr, setActiveQr] = useState<string | null>(null);

  // 业务系列：对应核心业务，跳转首页核心业务区域
  const PRODUCT_LINKS: FooterLink[] = [
    { label: t('footer.business.electricitySales'), to: '/#core-business' },
    { label: t('footer.business.greenCertificates'), to: '/#core-business' },
    { label: t('footer.business.zeroCarbonFactory'), to: '/#core-business' },
    { label: t('footer.business.virtualPowerPlant'), to: '/#core-business' },
    { label: t('footer.business.powerOperation'), to: '/#core-business' },
    { label: t('footer.business.newEnergyInvestment'), to: '/#core-business' },
  ];

  // 服务与支持
  const SERVICE_LINKS: FooterLink[] = [
    { label: t('footer.services.consult'), to: '/contact' },
    { label: t('footer.services.contact'), to: '/contact' },
    { label: t('footer.links.service'), to: '/service' },
    { label: t('footer.links.news'), to: '/news' },
  ];

  const SOCIAL_ACCOUNTS: SocialAccount[] = [
    { key: 'wechat', label: t('footer.cooperation.wechat'), qr: '/contact.jpg', icon: <WechatWorkIcon /> },
    { key: 'gzh', label: '公众号', qr: '/gzh.png', icon: <WechatIcon /> },
    { key: 'sph', label: '视频号', qr: '/sph.png', icon: <ChannelIcon /> },
    { key: 'douyin', label: '抖音', qr: '/douyin.png', icon: <DouyinIcon /> },
  ];

  return (
    <footer className="bg-white text-gray-500 pt-24 pb-12 border-t border-gray-200">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-24">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2 mb-8 cursor-pointer group">
              <img
                src="/logo.png"
                alt={t('nav.brandName')}
                className="w-22 h-22 -my-3 object-contain transition-transform group-hover:scale-105 duration-300"
              />
              <span className="text-xl font-bold tracking-tighter leading-none text-gray-900 ml-1">
                {t('nav.brandName')}
              </span>
            </Link>
            <p className="text-gray-400 text-[13px] leading-relaxed max-w-xs font-light">
              {t('footer.desc')}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-gray-900 font-medium mb-6 tracking-tight">{t('footer.productSeries')}</h4>
            <ul className="flex flex-col gap-3 text-[13px] font-light text-gray-500">
              {PRODUCT_LINKS.map((link, idx) => (
                <li key={`${link.to}-${idx}`}>
                  <Link to={link.to} className="hover:text-gray-900 transition-colors inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-gray-900 font-medium mb-6 tracking-tight">{t('footer.serviceSupport')}</h4>
            <ul className="flex flex-col gap-3 text-[13px] font-light text-gray-500">
              {SERVICE_LINKS.map((link, idx) => (
                <li key={`${link.to}-${idx}`}>
                  <Link to={link.to} className="hover:text-gray-900 transition-colors inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-gray-900 font-medium mb-6 tracking-tight">{t('footer.cooperation.title')}</h4>
            <ul className="flex flex-col gap-3 text-[13px] font-light text-gray-500">
              <li>
                <a
                  href="tel:400-711-8088"
                  className="hover:text-gray-900 transition-colors inline-flex items-center gap-3"
                >
                  <Phone className="w-4 h-4 text-gray-300" strokeWidth={1.5} />
                  <span>400-711-8088</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:znfut@znfut.com"
                  className="hover:text-gray-900 transition-colors inline-flex items-center gap-3"
                >
                  <Mail className="w-4 h-4 text-gray-300" strokeWidth={1.5} />
                  <span>znfut@znfut.com</span>
                </a>
              </li>
              <li>
                <div className="inline-flex items-start gap-3 text-gray-500">
                  <MapPin className="w-4 h-4 text-gray-300 mt-0.5 shrink-0" strokeWidth={1.5} />
                  <span>上海市奉贤区庄行光明路58号1号楼3层</span>
                </div>
              </li>
              <li className="pt-2">
                <p className="text-[13px] font-medium text-gray-900 mb-3">
                  {t('footer.cooperation.social')}
                </p>
                <div className="flex flex-wrap gap-4">
                  {SOCIAL_ACCOUNTS.map((account) => (
                    <div
                      key={account.key}
                      className="relative"
                      onMouseEnter={() => setActiveQr(account.key)}
                      onMouseLeave={() => setActiveQr(null)}
                    >
                      <button
                        type="button"
                        aria-label={account.label}
                        className={`text-gray-500 hover:text-gray-900 transition-colors ${
                          activeQr === account.key ? 'text-gray-900' : ''
                        }`}
                      >
                        {account.icon}
                      </button>
                      {activeQr === account.key && (
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-3 bg-white border border-gray-100 shadow-xl rounded-lg z-10 w-36">
                          <img
                            src={account.qr}
                            alt={account.label}
                            className="w-28 h-28 object-cover rounded mx-auto"
                          />
                          <p className="text-center text-[12px] text-gray-500 mt-2">{account.label}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[12px] text-gray-400 font-light">
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/privacy" className="hover:text-gray-900 transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link to="/legal" className="hover:text-gray-900 transition-colors">
              {t('footer.legal')}
            </Link>
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900 transition-colors"
            >
              浙ICP备2026033892号-1
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
