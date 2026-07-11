import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApiData, assetUrl } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

interface Area {
  title: string;
  desc: string;
  img: string;
}

const DEFAULT_AREAS: Area[] = [
  {
    title: '售电业务',
    desc: '深耕电力交易市场，帮助用户降低用电成本，已累计服务1万+用户、交易300亿千瓦时电量。',
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '电力交易托管',
    desc: '依托电力交易辅助决策平台与专业分析师团队，提供全流程或半托管式电力交易服务。',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '绿电绿证交易',
    desc: '“证电合一”绿电交易与绿证服务，助力企业完成可再生能源消纳与碳排放抵扣。',
    img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '零碳工厂',
    desc: '提供ESG合规、碳足迹核算、碳排放核查及CBAM申报等一站式零碳工厂建设服务。',
    img: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '虚拟电厂',
    desc: '聚合分布式电源、储能及可调负荷，优化用能配置，参与电网调峰填谷，创造更大电力价值。',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '电力运维托管',
    desc: 'AI驱动、主动守护，提供220kV及以下输变配电工程、光储充一体化及智能微网运维服务。',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
  },
];

interface CoreBusinessItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export function BusinessAreas() {
  const { t } = useTranslation();
  const coreBusiness = useApiData<CoreBusinessItem[]>('/core-business', []);
  const apiAreas: Area[] = coreBusiness.length
    ? coreBusiness.map((b) => ({ title: b.title, desc: b.subtitle, img: b.image }))
    : DEFAULT_AREAS;

  return (
    <section id="core-business" className="py-24 bg-page px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 px-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">
              {t('home.coreBusiness')}
            </h2>
            <div className="w-8 h-[1px] bg-gray-400"></div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/products" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors font-medium group text-[13px] tracking-wide">
              {t('home.viewAllProducts')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {apiAreas.map((area, index) => (
            <motion.div
              key={area.title + index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-[450px] overflow-hidden cursor-pointer bg-white"
            >
              <img
                src={assetUrl(area.img)}
                alt={area.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="absolute bottom-0 left-0 right-0 p-10 flex flex-col justify-end z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-medium text-white mb-2">{area.title}</h3>
                <p className="text-white/70 text-[14px] leading-relaxed font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {area.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
