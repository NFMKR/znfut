import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApiData, assetUrl, useBanner } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

const NEWS_LIST = [
  {
    id: 1,
    date: '2026-06-30',
    category: '公司动态',
    title: '中能未来年成交绿证突破1000万张',
    desc: '绿电绿证交易业务持续放量，年服务400余家用户，助力企业完成可再生能源消纳与碳排放抵扣，提升产品国际竞争力。',
    img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 2,
    date: '2026-06-15',
    category: '项目案例',
    title: '中能未来山西大宁100MW光伏项目并网发电',
    desc: '项目位于临汾市大宁县，年发电量2亿千瓦时，已成为能源转型与生态治理的示范样板，实现经济效益与环境效益双赢。',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 3,
    date: '2026-05-28',
    category: '项目案例',
    title: '电力交易托管助力制造企业年省电费300万元',
    desc: '全流程售电代理服务帮助企业降低用电成本15%，实现零偏差考核与100%续约率，建立长期稳定的合作关系。',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 4,
    date: '2026-05-10',
    category: '行业资讯',
    title: '全国统一电力市场建设提速，售电业务迎来新机遇',
    desc: '随着电力生产组织方式全面转向市场，用户可自主选择售电公司购电，中能未来以专业服务助力客户降本增效、绿色转型。',
    img: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1000&auto=format&fit=crop'
  }
];

const CATEGORY_VALUES = ['全部新闻', '公司动态', '行业资讯', '项目案例', '国家相关政策'];

interface NewsItem {
  id: number;
  date: string;
  category: string;
  title: string;
  desc: string;
  img: string;
}

export function NewsPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const apiNews = useApiData<NewsItem[]>('/news', NEWS_LIST);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category === 'company') {
      setActiveCategory(1);
    } else if (category === 'industry') {
      setActiveCategory(2);
    } else if (category === 'project') {
      setActiveCategory(3);
    } else if (category === 'policy') {
      setActiveCategory(4);
    }
  }, [searchParams]);

  const banner = useBanner('news', {
    id: 0,
    key: 'news',
    title: t('news.title'),
    subtitle: t('news.subtitle'),
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });

  const categoryLabels = [
    t('news.categories.all'),
    t('news.categories.company'),
    t('news.categories.industry'),
    t('news.categories.project'),
    t('news.categories.policy'),
  ];

  const filteredNews = apiNews.filter(item => {
    if (activeCategory === 0) return true;
    return item.category === CATEGORY_VALUES[activeCategory];
  });

  // 切换分类时重置显示数量
  useEffect(() => {
    setVisibleCount(5);
  }, [activeCategory]);

  const displayedNews = filteredNews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredNews.length;

  const handleLoadMore = () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 5);
      setLoading(false);
    }, 400);
  };

  return (
    <div className="pt-20 min-h-screen bg-page pb-32">
      {/* Banner */}
      <div className="relative h-[40vh] min-h-[300px] w-full mb-24 overflow-hidden">
        <img
          src={assetUrl(banner.image) || 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=2000&auto=format&fit=crop'}
          alt={banner.title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-medium mb-6 tracking-tight"
          >
            {banner.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg text-white/80 max-w-2xl text-center font-light tracking-wide"
          >
            {banner.subtitle}
          </motion.p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-gray-200 pb-8"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tight mb-4">
              {t('news.title')}
            </h1>
            <p className="text-gray-500 text-lg font-light">{t('news.subtitle')}</p>
          </div>

          <div className="flex flex-wrap gap-6">
            {categoryLabels.map((cat, i) => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(i)}
                className={`text-[13px] tracking-wide font-medium transition-colors ${
                  activeCategory === i 
                    ? 'text-gray-900 border-b-2 border-gray-900 pb-1' 
                    : 'text-gray-400 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col gap-12">
          {displayedNews.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white p-6 border border-gray-100 hover:border-gray-200 transition-colors"
            >
              <div className="md:col-span-5 relative aspect-[4/3] overflow-hidden bg-gray-100">
                <img 
                  src={assetUrl(item.img)} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="md:col-span-7 flex flex-col justify-center lg:pl-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[11px] font-medium tracking-widest uppercase text-brand">
                    {item.category}
                  </span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span className="text-[12px] text-gray-400 font-medium tracking-widest uppercase">{item.date}</span>
                </div>
                <h3 className="text-2xl font-medium text-gray-900 mb-4 group-hover:text-brand transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed font-light line-clamp-3">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center mt-20">
            <p className="text-gray-500 text-lg font-light">{t('news.noNews')}</p>
          </div>
        )}

        {/* 加载更多：超过 5 篇且还有未加载内容时显示 */}
        {hasMore && filteredNews.length > 0 && (
          <div className="flex justify-center mt-20">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="px-8 py-3 bg-white border border-gray-200 text-gray-900 font-medium hover:border-gray-900 transition-colors text-[13px] tracking-wide flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin"></span>
                  {t('common.loading')}
                </>
              ) : (
                t('common.loadMore')
              )}
            </button>
          </div>
        )}

        {/* 全部加载完成提示：仅当总数超过 5 且已全部展示时显示 */}
        {!hasMore && filteredNews.length > 5 && (
          <div className="text-center mt-20 text-gray-400 text-[14px] font-light">
            {t('common.allLoaded')}
          </div>
        )}
      </div>
    </div>
  );
}
