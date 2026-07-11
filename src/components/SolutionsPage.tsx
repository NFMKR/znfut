import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const SOLUTION_ITEMS = [
  { slug: 'electricity-sales', titleKey: 'nav.solutions.electricitySales' },
  { slug: 'green-certificate', titleKey: 'nav.solutions.greenCertificate' },
  { slug: 'zero-carbon-factory', titleKey: 'nav.solutions.zeroCarbonFactory' },
  { slug: 'virtual-power-plant', titleKey: 'nav.solutions.virtualPowerPlant' },
  { slug: 'power-om', titleKey: 'nav.solutions.powerOm' },
  { slug: 'new-energy', titleKey: 'nav.solutions.newEnergy' },
];

const SOLUTION_CONTENT: Record<string, { title: string; subtitle: string; paragraphs: string[]; image: string }> = {
  'electricity-sales': {
    title: '售电业务',
    subtitle: '帮助用户降低用电成本，完成绿色转型',
    paragraphs: [
      '中能未来依托专业电力交易团队与自主研发的辅助决策平台，为工商业用户提供全流程售电代理服务。',
      '服务覆盖年度、月度、月内等多周期交易，结合负荷预测与价格研判，帮助用户优化购电策略、降低用电成本。目前已累计服务上万家用户，年交易电量超 300 亿千瓦时。',
    ],
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2000&auto=format&fit=crop',
  },
  'green-certificate': {
    title: '绿电绿证交易',
    subtitle: '助力企业完成可再生能源消纳与碳排放抵扣',
    paragraphs: [
      '绿电绿证交易是中能未来为企业实现绿色用能、应对碳关税与供应链碳中和要求的重要抓手。',
      '通过绿电采购与绿证划转，帮助企业提升产品国际竞争力，满足出口合规与 ESG 披露要求，年成交绿证已突破千万张。',
    ],
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2000&auto=format&fit=crop',
  },
  'zero-carbon-factory': {
    title: '零碳工厂',
    subtitle: '从用能诊断到零碳认证的一站式服务',
    paragraphs: [
      '中能未来为企业提供零碳工厂整体解决方案，包括分布式光伏、储能、余热利用、绿电采购及碳管理体系建设。',
      '通过“源网荷储一体化”优化，实现工厂用能的清洁化、低碳化与经济性，助力企业打造绿色供应链标杆。',
    ],
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2000&auto=format&fit=crop',
  },
  'virtual-power-plant': {
    title: '虚拟电厂',
    subtitle: '聚合分布式资源，参与电力市场与电网调节',
    paragraphs: [
      '中能未来虚拟电厂通过先进的云平台与智能算法，聚合工商业负荷、分布式电源、储能等可调资源。',
      '参与电力需求响应、辅助服务与现货市场，帮助用户在保障生产的同时获取额外收益，提升能源资产价值。',
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
  },
  'power-om': {
    title: '电力运维托管',
    subtitle: '专业化、数字化、全生命周期的运维保障',
    paragraphs: [
      '中能未来为用户提供变电站、配电系统、分布式能源资产的运维托管服务。',
      '依托智能监测与巡检体系，实现故障预警、快速响应与能效优化，保障用户供用电系统安全、稳定、经济运行。',
    ],
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a782?q=80&w=2000&auto=format&fit=crop',
  },
  'new-energy': {
    title: '新能源投资运营',
    subtitle: '从项目开发到资产运营的全流程服务',
    paragraphs: [
      '中能未来聚焦光伏、风电、储能等新能源项目，提供投资、建设、运营一体化服务。',
      '通过科学选址、精细设计与智慧运维，为用户创造长期稳定的新能源收益，推动能源结构绿色转型。',
    ],
    image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=2000&auto=format&fit=crop',
  },
};

export function SolutionsIndexPage() {
  const { t } = useTranslation();
  return (
    <div className="pt-16 min-h-screen bg-page pb-32">
      <div className="relative h-[40vh] min-h-[300px] w-full overflow-hidden mb-24">
        <img
          src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2000&auto=format&fit=crop"
          alt={t('nav.solutions.title')}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-medium mb-6 tracking-tight"
          >
            {t('nav.solutions.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg text-white/80 max-w-2xl text-center font-light"
          >
            探索中能未来全系列零碳综合能源服务
          </motion.p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTION_ITEMS.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              <Link
                to={`/solutions/${item.slug}`}
                className="group block bg-white p-8 border border-gray-100 hover:border-gray-200 transition-all h-full"
              >
                <h3 className="text-xl font-medium text-gray-900 mb-3 group-hover:text-brand transition-colors">
                  {t(item.titleKey as any)}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed font-light mb-6">
                  {SOLUTION_CONTENT[item.slug]?.subtitle}
                </p>
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-gray-900 group-hover:text-brand transition-colors">
                  了解详情
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SolutionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const content = slug ? SOLUTION_CONTENT[slug] : undefined;

  if (!content) {
    return (
      <div className="pt-16 min-h-screen bg-page flex items-center justify-center">
        <p className="text-gray-500">未找到相关内容</p>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-page pb-32">
      <div className="relative h-[45vh] min-h-[360px] w-full overflow-hidden mb-20">
        <img src={content.image} alt={content.title} className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-medium mb-4 tracking-tight"
          >
            {content.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg text-white/80 max-w-2xl text-center font-light"
          >
            {content.subtitle}
          </motion.p>
        </div>
      </div>

      <div className="max-w-[820px] mx-auto px-6 lg:px-12">
        <Link to="/solutions" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-[14px] mb-12">
          <ArrowLeft className="w-4 h-4" />
          返回产品与解决方案
        </Link>
        <div className="bg-white p-10 md:p-14 border border-gray-100">
          {content.paragraphs.map((p, i) => (
            <p key={i} className="text-gray-600 leading-relaxed font-light mb-6 last:mb-0">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
