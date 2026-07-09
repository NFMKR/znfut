import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { useApiData, assetUrl, useBanner } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

const NEWS_LIST = [
  {
    id: 1,
    date: '2024-01-15',
    category: '公司新闻',
    title: '贝安星专利布局完成，为全球化发展奠定基础',
    desc: '已成功获得1项外观专利、2项实用新型专利及1份版权证书，为全球化发展奠定坚实基础。专利先行策略将助力品牌在国际市场建立竞争壁垒。',
    img: 'https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 2,
    date: '2024-01-10',
    category: '公司新闻',
    title: '贝安星启动海外布局计划，拓展全球市场',
    desc: '通过专利先行、区域定制和国际合作三大策略，将优质的儿童智能水杯产品推向全球市场，致力于成为全球未成年产品的知名品牌。',
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 3,
    date: '2024-01-05',
    category: '产品资讯',
    title: '新品发布：食品级材质认证智能水杯上市',
    desc: '推出具备食品级材质认证的新型号水杯，采用Tritan材质适合夏季使用，满足不同地区用户对安全材质的严格要求，让家长更放心。',
    img: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 4,
    date: '2023-12-28',
    category: '展会活动',
    title: '精彩亮相上海国际儿童用品博览会',
    desc: '贝安星携指纹识别智能水杯及配套App参展，吸引众多家长和经销商关注，进一步提升品牌知名度和市场影响力。',
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop'
  }
];

const CATEGORY_VALUES = ['全部新闻', '公司动态', '产品资讯', '展会活动'];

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
  const [activeCategory, setActiveCategory] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const apiNews = useApiData<NewsItem[]>('/news', NEWS_LIST);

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
    t('news.categories.product'),
    t('news.categories.event'),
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
    <div className="pt-[72px] min-h-screen bg-page pb-32">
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
                  <span className="text-[11px] font-medium tracking-widest uppercase text-[#0D9488]">
                    {item.category}
                  </span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span className="text-[12px] text-gray-400 font-medium tracking-widest uppercase">{item.date}</span>
                </div>
                <h3 className="text-2xl font-medium text-gray-900 mb-4 group-hover:text-[#0D9488] transition-colors leading-snug">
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
