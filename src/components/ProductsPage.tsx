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
    title: '售电业务',
    desc: '深耕电力交易市场，为用户提供全流程售电代理服务，降低用电成本。',
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '绿电绿证',
    desc: '“证电合一”绿电交易与绿色电力证书服务，助力企业绿色转型。',
    img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '零碳工厂',
    desc: '提供ESG合规、碳足迹核算、碳排放核查及CBAM申报等一站式零碳服务。',
    img: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '虚拟电厂',
    desc: '聚合分布式电源、储能及可调负荷，参与电网调峰填谷，创造更大价值。',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '电力运维托管',
    desc: 'AI驱动、主动守护，提供输变配电工程及智能微网全生命周期运维。',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
  },
  {
    title: '新能源投资运营',
    desc: '聚焦风电、光伏、储能、充电桩等清洁能源项目的投资开发与运营管理。',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
  },
];

const DEFAULT_PRODUCTS: Product[] = [
  { id: 1, category: '售电业务', name: '全流程售电代理服务', desc: '用电分析、交易策略制定、交易执行、结算对账等全流程服务', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop', sort_order: 0 },
  { id: 2, category: '售电业务', name: '电力交易托管服务', desc: '依托辅助决策平台与专业分析师团队，提供全/半托管服务', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop', sort_order: 1 },
  { id: 3, category: '售电业务', name: '企业用电成本优化方案', desc: '定制化用电分析与策略，帮助企业降本增效', image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1000&auto=format&fit=crop', sort_order: 2 },
  { id: 4, category: '绿电绿证', name: '绿电绿证交易服务', desc: '证电合一，提供权威可信的绿色电力消费凭证', image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop', sort_order: 0 },
  { id: 5, category: '零碳工厂', name: '零碳工厂一站式建设', desc: '碳足迹核算、碳排放核查、CBAM申报及ESG合规服务', image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop', sort_order: 0 },
  { id: 6, category: '虚拟电厂', name: '虚拟电厂聚合运营', desc: '聚合分布式资源，参与电网调峰填谷，优化用能配置', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop', sort_order: 0 },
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
                ? 'bg-brand-hover text-white border border-brand-hover'
                : 'bg-white text-gray-600 hover:bg-brand-light hover:border-brand/20 border border-gray-200'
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
                  ? 'bg-brand-hover text-white border border-brand-hover'
                  : 'bg-white text-gray-600 hover:bg-brand-light hover:border-brand/20 border border-gray-200'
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
                <h3 className="text-lg font-medium text-gray-900 mb-2 group-hover:text-brand transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed font-light mb-4 line-clamp-2">
                  {product.desc || '了解更多产品详情'}
                </p>
                <Link
                  to={`/products/${product.id}`}
                  className="inline-flex items-center gap-2 text-gray-900 font-medium text-[13px] group/btn transition-colors hover:text-brand"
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
