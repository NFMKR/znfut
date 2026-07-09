import { motion } from 'motion/react';
import { Shield, Heart, Award, Users } from 'lucide-react';
import { useBanner } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

const ESG_ICONS = [Shield, Heart, Award, Users];

export function SustainabilityPage() {
  const { t } = useTranslation();

  const banner = useBanner('sustainability', {
    id: 0,
    key: 'sustainability',
    title: t('sustainability.title'),
    subtitle: t('sustainability.subtitle'),
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });

  const pageContents = [
    { id: 1, title: t('sustainability.cards.safety'), content: t('sustainability.cards.safetyDesc') },
    { id: 2, title: t('sustainability.cards.health'), content: t('sustainability.cards.healthDesc') },
    { id: 3, title: t('sustainability.cards.quality'), content: t('sustainability.cards.qualityDesc') },
    { id: 4, title: t('sustainability.cards.user'), content: t('sustainability.cards.userDesc') },
  ];
  const commitment = {
    title: t('sustainability.commitment'),
    content: t('sustainability.commitmentDesc'),
  };

  return (
    <div className="pt-[72px] min-h-screen bg-page pb-32">
      {/* Banner */}
      <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden mb-24">
        <img
          src={banner.image || 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2000&auto=format&fit=crop'}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {pageContents.map((item, index) => {
            const Icon = ESG_ICONS[index % ESG_ICONS.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-10 border border-gray-100 hover:border-gray-200 transition-colors flex flex-col items-center text-center group"
              >
                <div className="mb-6">
                  <Icon className="w-8 h-8 text-gray-900 group-hover:text-[#0D9488] transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed font-light">{item.content}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-3xl font-medium text-gray-900 mb-8 tracking-tight">{commitment.title}</h2>
            <div className="w-8 h-[1px] bg-gray-400 mb-10"></div>
            <p className="text-gray-500 leading-relaxed font-light text-[15px]">
              {commitment.content}
            </p>
          </div>
          <div className="flex-1 w-full">
            <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1516972810927-80185027ca84?q=80&w=1000&auto=format&fit=crop"
                alt="Children drinking"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
