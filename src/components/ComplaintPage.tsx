import { motion } from 'motion/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useBanner } from '../hooks/useApiData';

export function ComplaintPage() {
  const { t } = useTranslation();
  const banner = useBanner('service', {
    id: 0,
    key: 'service',
    title: t('nav.serviceSubs.complaint'),
    subtitle: '您的反馈是我们持续改进的动力',
    image: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });
  const [form, setForm] = useState({ name: '', contact: '', content: '' });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.contact || !form.content) return;
    setStatus('success');
    setForm({ name: '', contact: '', content: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <div className="pt-16 min-h-screen bg-page pb-32">
      <div className="relative h-[40vh] min-h-[300px] w-full overflow-hidden mb-20">
        <img
          src={banner.image || 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2000&auto=format&fit=crop'}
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

      <div className="max-w-[720px] mx-auto px-6 lg:px-12">
        <div className="bg-white p-10 md:p-14 border border-gray-100">
          {status === 'success' && (
            <div className="mb-6 p-4 bg-gray-50 text-gray-900 text-[14px]">
              提交成功，我们会尽快与您联系处理。
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-2">姓名 *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 focus:border-brand focus:outline-none text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-2">联系方式 *</label>
              <input
                type="text"
                required
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 focus:border-brand focus:outline-none text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-2">投诉或建议内容 *</label>
              <textarea
                required
                rows={5}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 focus:border-brand focus:outline-none text-[14px] resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-brand hover:bg-brand-hover text-white px-8 py-3 text-[14px] font-medium transition-colors"
            >
              提交
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
