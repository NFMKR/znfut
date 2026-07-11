import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useBanner } from '../hooks/useApiData';

export function MallPage() {
  const { t } = useTranslation();
  const banner = useBanner('mall', {
    id: 0,
    key: 'mall',
    title: t('nav.mall'),
    subtitle: '便捷、透明、省心的能源零售套餐服务',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });

  return (
    <div className="pt-20 min-h-screen bg-page pb-32">
      <div className="relative h-[40vh] min-h-[300px] w-full overflow-hidden mb-20">
        <img
          src={banner.image || 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop'}
          alt={banner.title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-medium mb-4 tracking-tight"
          >
            {banner.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg text-white/80 max-w-2xl text-center font-light"
          >
            {banner.subtitle}
          </motion.p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="bg-white p-10 md:p-14 border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-medium text-gray-900 mb-4">{t('nav.mallSubs.shanghaiRetail')}</h2>
            <p className="text-gray-500 font-light leading-relaxed max-w-xl">
              面向上海地区电力用户，提供市场化零售套餐比价、签约与用电管理服务。帮助企业选择更优电价方案，降低用电成本。
            </p>
          </div>
          <a
            href="http://222.66.89.228:8080/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white px-8 py-3 text-[14px] font-medium transition-colors whitespace-nowrap"
          >
            前往套餐平台
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
