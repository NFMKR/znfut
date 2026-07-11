import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useBanner } from '../hooks/useApiData';

export function RDPage() {
  const { t } = useTranslation();
  const banner = useBanner('rd', {
    id: 0,
    key: 'rd',
    title: t('nav.rdSubs.vppPlatform'),
    subtitle: 'AI 驱动的分布式能源聚合与调度平台',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });

  return (
    <div className="pt-20 min-h-screen bg-page pb-32">
      <div className="relative h-[45vh] min-h-[360px] w-full overflow-hidden mb-20">
        <img
          src={banner.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop'}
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

      <div className="max-w-[820px] mx-auto px-6 lg:px-12">
        <div className="bg-white p-10 md:p-14 border border-gray-100">
          <p className="text-gray-600 leading-relaxed font-light mb-6">
            中能虚拟电厂云平台是公司自主研发的数字化能源管理系统，依托物联网、大数据与人工智能算法，实现分布式光伏、储能、充电桩、可调负荷等资源的实时接入与协同优化。
          </p>
          <p className="text-gray-600 leading-relaxed font-light mb-6">
            平台支持电力现货交易、需求响应、辅助服务等多场景应用，帮助用户挖掘能源资产价值，提升电网互动能力，实现源网荷储一体化智慧运营。
          </p>
          <p className="text-gray-600 leading-relaxed font-light">
            通过可视化监控、智能预警与策略推荐，中能虚拟电厂云平台让复杂的能源管理变得简单、高效、可预测，是企业迈向零碳未来的核心数字化底座。
          </p>
        </div>
      </div>
    </div>
  );
}
