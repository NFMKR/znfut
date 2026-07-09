import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { assetUrl } from '../hooks/useApiData';
import i18n from '../i18n';

interface Product {
  id: number;
  category: string;
  name: string;
  desc?: string;
  image?: string;
  sort_order: number;
}

const FALLBACK_PRODUCT: Product = {
  id: 0,
  category: '智能水杯',
  name: '儿童指纹智能水杯 Pro',
  desc: '配备指纹识别功能，安全卫生，防止拿错。专为 3-12 岁儿童设计的智能水杯，让家长更放心。',
  image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20premium%20kids%20smart%20water%20bottle%20with%20fingerprint%20lock%20and%20LED%20display%2C%20product%20photography%2C%20clean%20white%20background&image_size=landscape_4_3',
  sort_order: 0,
};

export function ProductDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product>(FALLBACK_PRODUCT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const API_URL = import.meta.env.VITE_API_URL || '/api';
    setLoading(true);
    fetch(`${API_URL}/products/${id}?lang=${i18n.language}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data) => {
        if (data && data.id) {
          setProduct(data);
        }
      })
      .catch(() => {
        // 接口异常时保留兜底数据
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="pt-[72px] min-h-screen bg-page pb-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-16">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-[14px] font-light mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('products.backToList')}
        </Link>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <span className="w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin"></span>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square bg-gray-100 overflow-hidden"
            >
              <img
                src={
                  assetUrl(product.image) ||
                  'https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=600&auto=format&fit=crop'
                }
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center"
            >
              <div className="text-[12px] text-gray-400 font-medium tracking-widest uppercase mb-4">
                {product.category}
              </div>
              <h1 className="text-3xl md:text-4xl font-medium text-gray-900 mb-8 tracking-tight">
                {product.name}
              </h1>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-500 text-[15px] leading-[1.8] font-light whitespace-pre-line">
                  {product.desc || t('products.noDesc')}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
