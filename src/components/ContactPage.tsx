import { motion } from 'motion/react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useBanner } from '../hooks/useApiData';

export function ContactPage() {
  const { t } = useTranslation();
  const banner = useBanner('contact', {
    id: 0,
    key: 'contact',
    title: t('nav.contact'),
    subtitle: '期待与您携手，共建零碳未来',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });

  return (
    <div className="pt-20 min-h-screen bg-page pb-32">
      <div className="relative h-[40vh] min-h-[300px] w-full overflow-hidden mb-20">
        <img
          src={banner.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop'}
          alt={banner.title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-medium mb-4 tracking-tight"
          >
            {banner.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg text-white/80 max-w-2xl text-center font-light"
          >
            {banner.subtitle}
          </motion.p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-10 border border-gray-100 flex flex-col items-center text-center">
            <Phone className="w-7 h-7 text-brand mb-5" strokeWidth={1.5} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">{t('support.hotline')}</h3>
            <p className="text-gray-500 text-[14px] font-light">{t('support.hotlineCN')}</p>
          </div>
          <div className="bg-white p-10 border border-gray-100 flex flex-col items-center text-center">
            <Mail className="w-7 h-7 text-brand mb-5" strokeWidth={1.5} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">{t('support.emailSupport')}</h3>
            <p className="text-gray-500 text-[14px] font-light">zhongnengfuture@163.com</p>
          </div>
          <div className="bg-white p-10 border border-gray-100 flex flex-col items-center text-center">
            <MapPin className="w-7 h-7 text-brand mb-5" strokeWidth={1.5} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">{t('support.address')}</h3>
            <p className="text-gray-500 text-[14px] font-light">{t('support.addressValue')}</p>
          </div>
        </div>

        <div className="bg-white p-10 md:p-14 border border-gray-100 text-center">
          <h2 className="text-2xl font-medium text-gray-900 mb-4">{t('support.leaveMessage')}</h2>
          <p className="text-gray-500 font-light mb-8">您也可以通过服务支持页提交留言，我们将在 1-2 个工作日内回复。</p>
        </div>
      </div>
    </div>
  );
}
