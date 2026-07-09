import { useEffect, useState } from 'react';
import { Hero } from './Hero';
import { BusinessAreas } from './BusinessAreas';
import { LatestNews } from './LatestNews';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApiData, assetUrl } from '../hooks/useApiData';

interface Banner {
  title: string;
  subtitle: string;
  image: string;
  cta_text: string;
  cta_link: string;
}

const DEFAULT_BANNERS: Banner[] = [
  {
    title: '中能未来\n全国一级零碳综合能源服务商',
    subtitle: '践行绿色低碳发展，助力社会绿色转型。以“AI + 能源”为生态，打造一站式零碳综合能源服务。',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2000&auto=format&fit=crop',
    cta_text: '进一步了解',
    cta_link: '/about',
  },
];

function CtaButton({ link, text }: { link: string; text: string }) {
  const label = text || '进一步了解';
  const to = link || '/about';

  if (to.startsWith('/')) {
    return (
      <Link
        to={to}
        className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-medium transition-all duration-300 flex items-center gap-3 group text-[13px] tracking-wide"
      >
        {label}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    );
  }

  return (
    <a
      href={to}
      className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-medium transition-all duration-300 flex items-center gap-3 group text-[13px] tracking-wide"
    >
      {label}
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </a>
  );
}

export function MainBanner() {
  const banners = useApiData<Banner[]>('/banners/home', DEFAULT_BANNERS);
  const [index, setIndex] = useState(0);
  const validBanners = banners.length > 0 ? banners : DEFAULT_BANNERS;

  useEffect(() => {
    setIndex(0);
  }, [validBanners.length]);

  useEffect(() => {
    if (validBanners.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % validBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [validBanners.length]);

  const goTo = (i: number) => setIndex(i);
  const prev = () => setIndex((prev) => (prev - 1 + validBanners.length) % validBanners.length);
  const next = () => setIndex((prev) => (prev + 1) % validBanners.length);

  const banner = validBanners[index];

  return (
    <section className="relative w-full h-[90vh] min-h-[600px] flex items-center mt-[72px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          <img
            src={assetUrl(banner.image)}
            alt={banner.title}
            className="w-full h-full object-cover object-center scale-105"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-[1500px] w-full mx-auto px-6 lg:px-12 flex flex-col items-start pt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-[1px] bg-white/60"></div>
              <span className="text-white/80 text-[11px] font-medium tracking-[0.3em] uppercase">Zero-Carbon Energy Services</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-[80px] font-medium text-white leading-[1.05] tracking-tight mb-8 whitespace-pre-line">
              {banner.title}
            </h1>
            <p className="text-base md:text-lg text-white/80 mb-12 max-w-lg leading-relaxed font-light">
              {banner.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <CtaButton link={banner.cta_link} text={banner.cta_text} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {validBanners.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
            aria-label="上一张"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={next}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
            aria-label="下一张"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {validBanners.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'bg-white w-6' : 'bg-white/40 w-2 hover:bg-white/70'
                }`}
                aria-label={`切换到第 ${i + 1} 张`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export function Home() {
  return (
    <>
      <MainBanner />
      <Hero />
      <BusinessAreas />
      <LatestNews />
    </>
  );
}
