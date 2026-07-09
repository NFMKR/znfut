import { Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface FooterLink {
  label: string;
  to: string;
}

export function Footer() {
  const { t } = useTranslation();

  // 产品系列：统一跳转到产品页
  const PRODUCT_LINKS: FooterLink[] = [
    { label: t('footer.products.smartCup'), to: '/products' },
    { label: t('footer.products.app'), to: '/products' },
    { label: t('footer.products.health'), to: '/products' },
    { label: t('footer.products.patent'), to: '/products' },
  ];

  // 服务与支持：去掉下载中心，其余统一跳转服务支持页
  const SERVICE_LINKS: FooterLink[] = [
    { label: t('footer.services.afterSales'), to: '/support' },
    { label: t('footer.services.faq'), to: '/support' },
    { label: t('footer.services.consult'), to: '/support' },
    { label: t('footer.services.contact'), to: '/support' },
  ];

  // 快速链接：跳转到对应页面
  const QUICK_LINKS: FooterLink[] = [
    { label: t('footer.links.story'), to: '/about' },
    { label: t('footer.links.news'), to: '/news' },
    { label: t('footer.links.careers'), to: '/about' },
    { label: t('footer.links.brand'), to: '/sustainability' },
    { label: t('footer.links.partners'), to: '/about' },
  ];

  const FOOTER_LINK_GROUPS: { title: string; links: FooterLink[] }[] = [
    { title: t('footer.productSeries'), links: PRODUCT_LINKS },
    { title: t('footer.serviceSupport'), links: SERVICE_LINKS },
    { title: t('footer.quickLinks'), links: QUICK_LINKS },
  ];

  return (
    <footer className="bg-white text-gray-500 pt-24 pb-12 border-t border-gray-200">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-24">

          <div className="lg:col-span-5 pr-8">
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
            <p className="text-gray-400 text-[13px] leading-relaxed max-w-sm mb-10 font-light">
              {t('footer.desc')}
            </p>
            <div className="flex flex-col gap-5 text-[13px] font-light">
              <div className="flex items-center gap-4 hover:text-gray-900 transition-colors cursor-pointer">
                <Phone className="w-4 h-4 text-gray-300" strokeWidth={1.5} />
                <span>400-800-8888</span>
              </div>
              <div className="flex items-center gap-4 hover:text-gray-900 transition-colors cursor-pointer">
                <Mail className="w-4 h-4 text-gray-300" strokeWidth={1.5} />
                <span>info@bayanxun.com</span>
              </div>
              <div className="flex items-start gap-4 hover:text-gray-900 transition-colors cursor-pointer">
                <MapPin className="w-4 h-4 text-gray-300 mt-0.5 shrink-0" strokeWidth={1.5} />
                <span>{t('support.addressValue')}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <h4 className="text-gray-900 font-medium mb-8 tracking-tight">{group.title}</h4>
                <ul className="flex flex-col gap-4 text-[13px] font-light text-gray-500">
                  {group.links.map((link, idx) => (
                    <li key={`${link.to}-${idx}`}>
                      <Link
                        to={link.to}
                        className="hover:text-gray-900 transition-colors inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[12px] text-gray-400 font-light">
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-gray-900 transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link to="/legal" className="hover:text-gray-900 transition-colors">
              {t('footer.legal')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
