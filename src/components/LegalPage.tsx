import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export function LegalPage() {
  const { t } = useTranslation();

  const sections: { title: string; body: string }[] = [
    { title: t('legal.ownership.title'), body: t('legal.ownership.body') },
    { title: t('legal.trademarks.title'), body: t('legal.trademarks.body') },
    { title: t('legal.use.title'), body: t('legal.use.body') },
    { title: t('legal.liability.title'), body: t('legal.liability.body') },
    { title: t('legal.links.title'), body: t('legal.links.body') },
    { title: t('legal.jurisdiction.title'), body: t('legal.jurisdiction.body') },
  ];

  return (
    <div className="pt-20 min-h-screen bg-white">
      <div className="max-w-[820px] mx-auto px-6 lg:px-12 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl md:text-5xl font-medium text-gray-900 mb-6 tracking-tight">
            {t('legal.title')}
          </h1>
          <p className="text-gray-400 text-[13px] font-light mb-16">
            {t('legal.updatedAt', { date: '2026-07-03' })}
          </p>
          <p className="text-gray-600 leading-relaxed font-light text-[15px] mb-16">
            {t('legal.intro')}
          </p>

          <div className="space-y-14">
            {sections.map((s, i) => (
              <motion.section
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className="text-xl font-medium text-gray-900 mb-4 tracking-tight">
                  {i + 1}. {s.title}
                </h2>
                <p className="text-gray-600 leading-relaxed font-light text-[15px] whitespace-pre-line">
                  {s.body}
                </p>
              </motion.section>
            ))}
          </div>

          <div className="mt-20 pt-10 border-t border-gray-100">
            <p className="text-gray-500 text-[13px] font-light leading-relaxed">
              {t('legal.contactPrefix')}{' '}
              <a href="mailto:zhongnengfuture@163.com" className="text-gray-900 underline underline-offset-4">
                zhongnengfuture@163.com
              </a>
              {t('legal.contactSuffix')}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
