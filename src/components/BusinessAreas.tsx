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
    <section className="py-24 bg-page px-6 lg:px-12">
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
