import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApiData, assetUrl } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

const NEWS = [
  {
    date: '2026-06-30',
    title: '中能未来年成交绿证突破1000万张',
    desc: '绿电绿证交易业务持续放量，年服务400余家用户，助力企业完成可再生能源消纳与碳排放抵扣。',
    img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop'
  },
  {
    date: '2026-06-15',
    title: '中能未来山西大宁100MW光伏项目并网发电',
    desc: '项目位于临汾市大宁县，年发电量2亿千瓦时，已成为能源转型与生态治理的示范样板。',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop'
  },
  {
    date: '2026-05-28',
    title: '中能未来电力交易托管助力制造企业年省电费300万元',
    desc: '全流程售电代理服务帮助企业降低用电成本15%，实现零偏差考核与100%续约率。',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop'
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
