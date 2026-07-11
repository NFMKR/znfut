import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export function PrivacyPage() {
  const { t } = useTranslation();

  const sections: { title: string; body: string }[] = [
    { title: t('privacy.collection.title'), body: t('privacy.collection.body') },
    { title: t('privacy.use.title'), body: t('privacy.use.body') },
    { title: t('privacy.sharing.title'), body: t('privacy.sharing.body') },
    { title: t('privacy.security.title'), body: t('privacy.security.body') },
    { title: t('privacy.children.title'), body: t('privacy.children.body') },
    { title: t('privacy.rights.title'), body: t('privacy.rights.body') },
    { title: t('privacy.changes.title'), body: t('privacy.changes.body') },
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
            {t('privacy.title')}
          </h1>
          <p className="text-gray-400 text-[13px] font-light mb-16">
            {t('privacy.updatedAt', { date: '2026-07-03' })}
          </p>
          <p className="text-gray-600 leading-relaxed font-light text-[15px] mb-16">
            {t('privacy.intro')}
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
              {t('privacy.contactPrefix')}{' '}
              <a href="mailto:zhongnengfuture@163.com" className="text-gray-900 underline underline-offset-4">
                zhongnengfuture@163.com
              </a>
              {t('privacy.contactSuffix')}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
