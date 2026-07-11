import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useApiData, useBanner } from '../hooks/useApiData';

interface MallContent {
  id: number;
  title: string;
  subtitle: string;
  button_text: string;
  button_link: string;
  translations?: string | Record<string, Record<string, string>>;
  sort_order: number;
  is_active: number;
}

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

  const mallList = useApiData<MallContent[]>('/mall', []);
  const hasData = mallList.length > 0;
  const displayList = hasData
    ? mallList
    : [
        {
          id: 0,
          title: t('nav.mallSubs.shanghaiRetail'),
          subtitle: '面向上海地区电力用户，提供市场化零售套餐比价、签约与用电管理服务。帮助企业选择更优电价方案，降低用电成本。',
          button_text: '前往套餐平台',
          button_link: 'http://222.66.89.228:8080/',
          is_active: 1,
          sort_order: 0,
        },
      ];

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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayList.map((mall, index) => {
            const showButton = mall.button_text && mall.button_text.trim();
            return (
              <motion.div
                key={mall.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-10 md:p-12 border border-gray-100 flex flex-col justify-between gap-8"
              >
                <div>
                  <h2 className="text-2xl font-medium text-gray-900 mb-4">{mall.title}</h2>
                  <p className="text-gray-500 font-light leading-relaxed">
                    {mall.subtitle}
                  </p>
                </div>
                {showButton && (
                  <a
                    href={mall.button_link || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white px-8 py-3 text-[14px] font-medium transition-colors whitespace-nowrap self-start"
                  >
                    {mall.button_text}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
