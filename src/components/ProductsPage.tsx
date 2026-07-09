import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApiData, assetUrl, useBanner } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

interface Category {
  title: string;
  desc: string;
  img: string;
}

interface Product {
  id: number;
  category: string;
  name: string;
  desc?: string;
  image?: string;
  sort_order: number;
}

const DEFAULT_CATEGORIES: Category[] = [
  {
    title: '智能水杯',
    desc: '指纹识别智能水杯，安全卫生，防止拿错。',
    img: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20colorful%20kids%20smart%20water%20bottle%20with%20fingerprint%20recognition%20lock%20on%20a%20clean%20white%20background%2C%20product%20photography%2C%20soft%20studio%20lighting%2C%20high%20detail&image_size=landscape_4_3',
  },
  {
    title: '饮水App',
    desc: '同步饮水曲线，个性化饮水计划管理。',
    img: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Flat%20lay%20of%20a%20smartphone%20showing%20a%20water%20drinking%20tracking%20app%20next%20to%20a%20colorful%20kids%20smart%20water%20bottle%2C%20clean%20minimal%20white%20background%2C%20soft%20studio%20lighting%2C%20product%20photography&image_size=landscape_4_3',
  },
  {
    title: '健康服务',
    desc: '喝水任务与奖励机制，培养良好习惯。',
    img: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cheerful%20child%20drinking%20water%20from%20a%20smart%20water%20bottle%20in%20a%20bright%20modern%20living%20room%2C%20lifestyle%20photography%2C%20warm%20natural%20light&image_size=landscape_4_3',
  },
  {
    title: '专利技术',
    desc: '1项外观专利、2项实用新型专利、1份版权证书。',
    img: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Close-up%20of%20patent%20certificates%20and%20innovative%20smart%20water%20bottle%20technology%20on%20a%20clean%20white%20desk%2C%20professional%20product%20photography&image_size=landscape_4_3',
  },
];

const DEFAULT_PRODUCTS: Product[] = [
  { id: 1, category: '智能水杯', name: '儿童指纹智能水杯 Pro', desc: '配备指纹识别功能，安全卫生', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20premium%20kids%20smart%20water%20bottle%20with%20fingerprint%20lock%20and%20LED%20display%2C%20product%20photography%2C%20clean%20white%20background&image_size=landscape_4_3', sort_order: 0 },
  { id: 2, category: '智能水杯', name: '儿童智能水杯 Mini', desc: '小巧便携，适合3-6岁儿童', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20compact%20colorful%20kids%20smart%20water%20bottle%2C%20mini%20size%2C%20product%20photography%2C%20clean%20white%20background&image_size=landscape_4_3', sort_order: 1 },
  { id: 3, category: '智能水杯', name: '儿童智能水杯 Plus', desc: '大容量设计，适合户外活动', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20large%20capacity%20kids%20smart%20water%20bottle%20with%20straw%20and%20colorful%20protective%20sleeve%2C%20product%20photography&image_size=landscape_4_3', sort_order: 2 },
  { id: 4, category: '饮水App', name: '贝安星饮水App', desc: '实时同步饮水数据，智能提醒', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Smartphone%20screen%20showing%20a%20cute%20water%20drinking%20tracker%20app%20for%20kids%20with%20charts%20and%20rewards%2C%20UI%20mockup%2C%20clean%20white%20background&image_size=landscape_4_3', sort_order: 0 },
  { id: 5, category: '健康服务', name: '个性化饮水计划', desc: '根据年龄定制专属饮水方案', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20weekly%20water%20drinking%20schedule%20planner%20for%20kids%20with%20colorful%20stickers%2C%20flat%20lay%2C%20clean%20white%20background&image_size=landscape_4_3', sort_order: 0 },
  { id: 6, category: '专利技术', name: '实用新型专利证书', desc: '2项实用新型专利，保障核心技术', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Official%20looking%20utility%20model%20patent%20certificate%20for%20fingerprint%20lock%20water%20bottle%2C%20professional%20document%20photography&image_size=landscape_4_3', sort_order: 0 },
];

export function ProductsPage() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const apiCategories = useApiData<Category[]>('/categories', DEFAULT_CATEGORIES);
  const apiProducts = useApiData<Product[]>('/products', DEFAULT_PRODUCTS);
  const banner = useBanner('products', {
    id: 0,
    key: 'products',
    title: t('products.title'),
    subtitle: t('products.subtitle'),
    image: 'https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });

  const displayedProducts = selectedCategory
    ? apiProducts.filter((p) => p.category === selectedCategory)
    : apiProducts;

  const pageSize = 6;
  const paginatedProducts = displayedProducts.slice(0, currentPage * pageSize);
  const totalPages = Math.ceil(displayedProducts.length / pageSize);

  useEffect(() => {
    setCurrentPage(1);
    setHasMore(true);
  }, [selectedCategory]);

  useEffect(() => {
    setHasMore(currentPage < totalPages);
  }, [currentPage, totalPages]);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      setLoading(true);
      setTimeout(() => {
        setCurrentPage((prev) => prev + 1);
        setLoading(false);
      }, 500);
    }
  };

  return (
    <div className="pt-[72px] min-h-screen bg-page pb-32">
      <div className="relative h-[50vh] min-h-[400px] w-full mb-24 overflow-hidden">
        <img
          src={assetUrl(banner.image) || 'https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=2000&auto=format&fit=crop'}
          alt={banner.title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-medium mb-6 tracking-tight"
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
        <div className="flex flex-wrap gap-4 mb-12">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-6 py-2 rounded-full text-[13px] font-medium transition-all ${
              selectedCategory === null
                ? 'bg-[#0F766E] text-white border border-[#0F766E]'
                : 'bg-white text-gray-600 hover:bg-teal-50 hover:border-teal-200 border border-gray-200'
            }`}
          >
            {t('products.allProducts')}
          </button>
          {apiCategories.map((category) => (
            <button
              key={category.title}
              onClick={() => setSelectedCategory(category.title)}
              className={`px-6 py-2 rounded-full text-[13px] font-medium transition-all ${
                selectedCategory === category.title
                  ? 'bg-[#0F766E] text-white border border-[#0F766E]'
                  : 'bg-white text-gray-600 hover:bg-teal-50 hover:border-teal-200 border border-gray-200'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginatedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-gray-100 hover:border-gray-200 transition-colors overflow-hidden"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <img
                  src={assetUrl(product.image) || 'https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=600&auto=format&fit=crop'}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="text-[11px] text-gray-400 font-medium tracking-widest uppercase mb-3">
                  {product.category}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2 group-hover:text-[#0D9488] transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed font-light mb-4 line-clamp-2">
                  {product.desc || '了解更多产品详情'}
                </p>
                <Link
                  to={`/products/${product.id}`}
                  className="inline-flex items-center gap-2 text-gray-900 font-medium text-[13px] group/btn transition-colors hover:text-[#0D9488]"
                >
                  {t('products.learnDetail')}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-16">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="px-8 py-3 bg-white border border-gray-200 text-gray-900 font-medium hover:border-gray-900 transition-colors text-[13px] tracking-wide flex items-center gap-2"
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

        {!hasMore && paginatedProducts.length > 0 && (
          <div className="text-center mt-16 text-gray-400 text-[14px] font-light">
            {t('products.allProductsLoaded')}
          </div>
        )}

        {paginatedProducts.length === 0 && (
          <div className="text-center mt-16">
            <p className="text-gray-500 text-lg font-light">{t('products.noProducts')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
