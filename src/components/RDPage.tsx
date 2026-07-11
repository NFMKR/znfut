import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useApiData, useBanner, assetUrl } from '../hooks/useApiData';

interface RDSection {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  image: string;
  sort_order: number;
  is_active: number;
}

export function RDIndexPage() {
  const { t } = useTranslation();
  const sections = useApiData<RDSection[]>('/rd-sections', []);
  const banner = useBanner('rd', {
    id: 0,
    key: 'rd',
    title: t('nav.rd'),
    subtitle: t('nav.rdSubs.desc'),
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });

  const staticItems: RDSection[] = [
    {
      id: 1,
      slug: 'vpp-platform',
      title: '中能虚拟电厂云平台',
      subtitle: 'AI 驱动的分布式能源聚合与调度平台',
      content: '',
      image: '',
      sort_order: 0,
      is_active: 1,
    },
    {
      id: 2,
      slug: 'ai-energy-brain',
      title: 'AI 能源大脑',
      subtitle: '负荷预测、价格研判与智能交易策略引擎',
      content: '',
      image: '',
      sort_order: 1,
      is_active: 1,
    },
    {
      id: 3,
      slug: 'trading-platform',
      title: '电力交易辅助决策平台',
      subtitle: '覆盖现货、中长期与辅助服务的全周期交易支持',
      content: '',
      image: '',
      sort_order: 2,
      is_active: 1,
    },
    {
      id: 4,
      slug: 'zero-carbon-platform',
      title: '零碳工厂数字化平台',
      subtitle: '碳核算、碳足迹与 ESG 合规一站式管理',
      content: '',
      image: '',
      sort_order: 3,
      is_active: 1,
    },
    {
      id: 5,
      slug: 'om-monitoring',
      title: '智慧运维监测系统',
      subtitle: '设备状态监测、故障预警与全生命周期运维',
      content: '',
      image: '',
      sort_order: 4,
      is_active: 1,
    },
  ];

  const displayItems = sections.length > 0 ? sections : staticItems;

  return (
    <div className="pt-20 min-h-screen bg-page pb-32">
      <div className="relative h-[45vh] min-h-[360px] w-full overflow-hidden mb-24">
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

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayItems.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              <Link
                to={`/rd/${item.slug}`}
                className="group block bg-white border border-gray-100 overflow-hidden hover:border-gray-200 transition-all h-full"
              >
                <div className="aspect-[16/9] bg-gray-50 overflow-hidden">
                  <img
                    src={item.image ? assetUrl(item.image) : 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-2 group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-[14px] leading-relaxed font-light mb-5">
                    {item.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[13px] font-medium text-gray-900 group-hover:text-brand transition-colors">
                    了解详情
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

const DETAIL_CONTENT: Record<string, { title: string; subtitle: string; paragraphs: string[] }> = {
  'vpp-platform': {
    title: '中能虚拟电厂云平台',
    subtitle: 'AI 驱动的分布式能源聚合与调度平台',
    paragraphs: [
      '中能虚拟电厂云平台是公司自主研发的数字化能源管理系统，依托物联网、大数据与人工智能算法，实现分布式光伏、储能、充电桩、可调负荷等资源的实时接入与协同优化。',
      '平台支持电力现货交易、需求响应、辅助服务等多场景应用，帮助用户挖掘能源资产价值，提升电网互动能力，实现源网荷储一体化智慧运营。',
      '通过可视化监控、智能预警与策略推荐，中能虚拟电厂云平台让复杂的能源管理变得简单、高效、可预测，是企业迈向零碳未来的核心数字化底座。',
    ],
  },
  'ai-energy-brain': {
    title: 'AI 能源大脑',
    subtitle: '负荷预测、价格研判与智能交易策略引擎',
    paragraphs: [
      'AI 能源大脑是中能未来基于深度学习与能源领域知识构建的智能决策引擎，通过对历史负荷、气象、市场电价、生产计划等多维数据的融合分析，实现高精度负荷预测与价格研判。',
      '系统可为售电代理、电力交易、虚拟电厂调度提供智能化策略建议，帮助交易团队捕捉市场机会、控制价格风险，提升决策效率与收益水平。',
      '持续迭代优化的算法模型，让 AI 能源大脑成为企业用能成本优化与能源资产增值的“智慧中枢”。',
    ],
  },
  'trading-platform': {
    title: '电力交易辅助决策平台',
    subtitle: '覆盖现货、中长期与辅助服务的全周期交易支持',
    paragraphs: [
      '电力交易辅助决策平台覆盖年度、月度、月内、现货及辅助服务等多周期交易场景，为中能未来交易团队与电力用户提供全流程数字化支持。',
      '平台集成市场数据、机组/负荷信息、交易规则与风险模型，实现报价策略模拟、持仓分析、盈亏测算与结算对账，提升交易决策的科学性与执行效率。',
      '依托 AI 能源大脑的预测能力，平台可自动生成交易建议并跟踪执行效果，已成为中能未来年交易电量超 300 亿千瓦时的核心工具。',
    ],
  },
  'zero-carbon-platform': {
    title: '零碳工厂数字化平台',
    subtitle: '碳核算、碳足迹与 ESG 合规一站式管理',
    paragraphs: [
      '零碳工厂数字化平台面向企业碳中和与 ESG 合规需求，提供碳排放核算、产品碳足迹追踪、CBAM 申报辅助及减排项目管理等一站式数字化服务。',
      '平台支持对接企业能源系统、生产系统及供应链数据，自动归集碳排放数据并生成符合 ISO 14064、GHG Protocol 等标准的核算报告。',
      '通过可视化看板与减排路径模拟，企业可清晰掌握碳排放现状、识别减排机会，并持续优化绿色供应链管理体系。',
    ],
  },
  'om-monitoring': {
    title: '智慧运维监测系统',
    subtitle: '设备状态监测、故障预警与全生命周期运维',
    paragraphs: [
      '智慧运维监测系统针对变电站、配电系统、分布式光伏、储能等能源资产，提供 7×24 小时在线监测、故障预警、智能诊断与运维调度服务。',
      '系统通过物联网终端实时采集设备运行数据，结合 AI 算法识别异常趋势，实现从“被动维修”到“主动预防”的运维模式升级。',
      '依托中能未来专业的运维团队，智慧运维监测系统已服务众多企业客户，保障供用电系统安全、稳定、经济运行。',
    ],
  },
};

export function RDDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const sections = useApiData<RDSection[]>('/rd-sections', []);
  const section = sections.find((s) => s.slug === slug);

  const fallback = slug ? DETAIL_CONTENT[slug] : undefined;
  if (!fallback) {
    return (
      <div className="pt-20 min-h-screen bg-page flex items-center justify-center">
        <p className="text-gray-500">未找到相关研发技术内容</p>
      </div>
    );
  }

  const title = section?.title || fallback.title;
  const subtitle = section?.subtitle || fallback.subtitle;
  const content = section?.content || fallback.paragraphs.join('\n\n');
  const paragraphs = content.split(/\n{2,}/).filter(Boolean);

  return (
    <div className="pt-20 min-h-screen bg-page pb-32">
      <div className="max-w-[820px] mx-auto px-6 lg:px-12 pt-16">
        <Link to="/rd" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-[14px] mb-12">
          <ArrowLeft className="w-4 h-4" />
          返回研发技术
        </Link>

        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4 tracking-tight">{title}</h1>
          <p className="text-lg text-gray-500 font-light">{subtitle}</p>
        </div>

        <div className="bg-white p-10 md:p-14 border border-gray-100">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-gray-600 leading-relaxed font-light mb-6 last:mb-0">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
