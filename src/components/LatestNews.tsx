import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApiData, assetUrl } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

const NEWS = [
  {
    date: '2024-01-15',
    title: '贝安星专利布局完成，为全球化发展奠定基础',
    desc: '已成功获得1项外观专利、2项实用新型专利及1份版权证书，为全球化发展奠定坚实基础。',
    img: 'https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=1000&auto=format&fit=crop'
  },
  {
    date: '2024-01-10',
    title: '贝安星启动海外布局计划，拓展全球市场',
    desc: '通过区域定制和国际合作策略，将优质的儿童智能水杯产品推向全球市场。',
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop'
  },
  {
    date: '2024-01-05',
    title: '新品发布：食品级材质认证智能水杯上市',
    desc: '推出具备食品级材质认证的新型号水杯，满足不同地区用户对安全材质的严格要求。',
    img: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop'
  }
];

interface NewsItem {
  date: string;
  title: string;
  desc: string;
  img: string;
}

export function LatestNews() {
  const { t } = useTranslation();
  const news = useApiData<NewsItem[]>('/news', NEWS);

  return (
    <section className="py-24 bg-white px-6 lg:px-12 pb-32">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 px-2">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">
              {t('home.latestNews')}
            </h2>
            <div className="w-8 h-[1px] bg-gray-400"></div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/news" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors font-medium group text-[13px] tracking-wide">
              {t('home.browseNews')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {news.map((item, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-gray-100">
                <img 
                  src={assetUrl(item.img)} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col flex-grow">
                <div className="text-gray-400 text-[11px] font-medium tracking-widest uppercase mb-3">
                  {item.date}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-3 group-hover:text-[#0D9488] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed font-light line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
