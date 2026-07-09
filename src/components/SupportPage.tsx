import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Download, BookOpen, MessageSquare, Wrench, CheckCircle, AlertCircle } from 'lucide-react';
import { useState, type FormEvent, type ChangeEvent } from 'react';
import { useBanner } from '../hooks/useApiData';
import { useTranslation } from 'react-i18next';

const SUPPORT_ICONS = [Wrench, MessageSquare, Download, BookOpen];

export function SupportPage() {
  const { t } = useTranslation();

  const banner = useBanner('support', {
    id: 0,
    key: 'support',
    title: t('support.title'),
    subtitle: t('support.subtitle'),
    image: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2000&auto=format&fit=crop',
    cta_text: '',
    cta_link: '',
    sort_order: 0,
    is_active: 1,
  });

  const supportCards = [
    { id: 1, title: t('support.cards.afterSales'), content: t('support.cards.afterSalesDesc') },
    { id: 2, title: t('support.cards.techConsult'), content: t('support.cards.techConsultDesc') },
    { id: 3, title: t('support.cards.software'), content: t('support.cards.softwareDesc') },
    { id: 4, title: t('support.cards.healthGuide'), content: t('support.cards.healthGuideDesc') },
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    content: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setErrorMessage('');
    }
  };

  const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setErrorMessage(t('support.form.errorName'));
      setSubmitStatus('error');
      return;
    }

    if (!formData.email.trim()) {
      setErrorMessage(t('support.form.errorEmail'));
      setSubmitStatus('error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage(t('support.form.errorEmailInvalid'));
      setSubmitStatus('error');
      return;
    }

    if (!formData.content.trim()) {
      setErrorMessage(t('support.form.errorContent'));
      setSubmitStatus('error');
      return;
    }
    
    setLoading(true);
    setSubmitStatus('idle');
    setErrorMessage('');
    
    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', company: '', content: '' });
      } else {
        setErrorMessage(result.error || '提交失败，请稍后重试');
        setSubmitStatus('error');
      }
    } catch (error) {
      setErrorMessage(t('support.form.errorNetwork'));
      setSubmitStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-[72px] min-h-screen bg-page pb-32">
      <div className="relative h-[40vh] min-h-[300px] w-full mb-24 overflow-hidden">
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
          {supportCards.map((card, index) => {
            const Icon = SUPPORT_ICONS[index % SUPPORT_ICONS.length];
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-10 border border-gray-100 hover:border-gray-200 transition-colors cursor-pointer group flex flex-col items-center text-center"
              >
                <div className="mb-6">
                  <Icon className="w-8 h-8 text-gray-900 group-hover:text-[#0D9488] transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">{card.title}</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed font-light">{card.content}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="flex-1">
            <h2 className="text-2xl font-medium text-gray-900 mb-10 tracking-tight">{t('support.contact')}</h2>
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-5">
                <div className="mt-1">
                  <Phone className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-2">{t('support.hotline')}</div>
                  <div className="text-gray-500 text-[14px] font-light">{t('support.hotlineCN')}</div>
                  <div className="text-gray-500 text-[14px] font-light mt-1">{t('support.hotlineGlobal')}</div>
                </div>
              </div>
              <div className="w-full h-[1px] bg-gray-100"></div>
              <div className="flex items-start gap-5">
                <div className="mt-1">
                  <Mail className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-2">{t('support.emailSupport')}</div>
                  <div className="text-gray-500 text-[14px] font-light">service@bayanxun.com</div>
                </div>
              </div>
              <div className="w-full h-[1px] bg-gray-100"></div>
              <div className="flex items-start gap-5">
                <div className="mt-1">
                  <MapPin className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-2">{t('support.address')}</div>
                  <div className="text-gray-500 text-[14px] leading-relaxed font-light">{t('support.addressValue')}</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex-[1.2] bg-white p-10 lg:p-12 border border-gray-100">
            <h3 className="text-xl font-medium text-gray-900 mb-8 tracking-tight">{t('support.leaveMessage')}</h3>

            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 bg-green-50 text-green-700 p-4 rounded-lg mb-6"
              >
                <CheckCircle className="w-5 h-5" />
                <span className="text-[14px] font-medium">{t('support.form.success')}</span>
              </motion.div>
            )}
            
            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 bg-red-50 text-red-700 p-4 rounded-lg mb-6"
              >
                <AlertCircle className="w-5 h-5" />
                <span className="text-[14px] font-medium">{errorMessage}</span>
              </motion.div>
            )}
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={t('support.form.name')}
                  className="bg-white px-5 py-4 text-[14px] border border-gray-200 outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488]/20 transition-colors placeholder:text-gray-400"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={t('support.form.email')}
                  className="bg-white px-5 py-4 text-[14px] border border-gray-200 outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488]/20 transition-colors placeholder:text-gray-400"
                />
              </div>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder={t('support.form.company')}
                className="bg-[#fafafa] px-5 py-4 text-[14px] border border-transparent outline-none focus:border-gray-300 transition-colors placeholder:text-gray-400"
              />
              <textarea
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                placeholder={t('support.form.content')}
                rows={4}
                className="bg-white px-5 py-4 text-[14px] border border-gray-200 outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488]/20 transition-colors resize-none placeholder:text-gray-400"
              ></textarea>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-[#0F766E] hover:bg-[#134E4A] disabled:bg-gray-400 text-white py-4 font-medium transition-colors mt-4 text-[14px] tracking-wide flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    {t('support.form.submitting')}
                  </>
                ) : (
                  t('support.form.submit')
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
