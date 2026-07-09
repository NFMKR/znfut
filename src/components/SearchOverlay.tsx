import { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { assetUrl } from '../hooks/useApiData';

const API_URL = import.meta.env.VITE_API_URL || '/api';
const API_ORIGIN = API_URL.replace(/\/api\/?$/, '');

interface Product {
  id: number;
  name: string;
  desc: string;
  image: string;
  category: string;
}
interface NewsItem {
  id: number;
  title: string;
  desc: string;
  img: string;
  date: string;
  category: string;
}
interface NavPage {
  label: string;
  path: string;
}

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const { t, i18n } = useTranslation();
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // 可搜索的导航页面（与 Header NAV_ITEMS 保持一致）
  const navPages: NavPage[] = useMemo(
    () => [
      { label: t('nav.home'), path: '/' },
      { label: t('nav.products'), path: '/products' },
      { label: t('nav.support'), path: '/support' },
      { label: t('nav.news'), path: '/news' },
      { label: t('nav.sustainability'), path: '/sustainability' },
      { label: t('nav.about'), path: '/about' },
    ],
    [t]
  );

  // 打开时聚焦输入框
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [open]);

  // ESC 关闭
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  // 加载所有可搜索数据（带语言参数）
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    Promise.all([
      fetch(`${API_URL}/products?lang=${i18n.language}`).then((r) => r.ok ? r.json() : []),
      fetch(`${API_URL}/news?lang=${i18n.language}`).then((r) => r.ok ? r.json() : []),
    ])
      .then(([p, n]) => {
        if (cancelled) return;
        setProducts(Array.isArray(p) ? p : []);
        setNews(Array.isArray(n) ? n : []);
      })
      .catch(() => {
        if (cancelled) return;
        setProducts([]);
        setNews([]);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [open, i18n.language]);

  // 实时过滤
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { pages: [], products: [], news: [] };
    return {
      pages: navPages.filter((p) => p.label?.toLowerCase().includes(q)),
      products: products.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.desc?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q)
      ),
      news: news.filter(
        (n) =>
          n.title?.toLowerCase().includes(q) ||
          n.desc?.toLowerCase().includes(q) ||
          n.category?.toLowerCase().includes(q)
      ),
    };
  }, [query, products, news, navPages]);

  const hasResults =
    results.pages.length > 0 || results.products.length > 0 || results.news.length > 0;
  const showNoResult = query.trim().length > 0 && !loading && !hasResults;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="absolute top-0 left-0 right-0 bg-white shadow-2xl"
          >
            <div className="max-w-[900px] mx-auto px-6 lg:px-12 py-8">
              {/* 搜索输入 */}
              <div className="flex items-center gap-4 border-b-2 border-gray-900 pb-4">
                <Search className="w-5 h-5 text-gray-900" strokeWidth={2} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('common.searchPlaceholder')}
                  className="flex-1 text-2xl md:text-3xl font-medium text-gray-900 placeholder-gray-300 outline-none bg-transparent"
                />
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-900 transition-colors p-2"
                  aria-label={t('common.close')}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 搜索提示/结果 */}
              <div className="mt-6 max-h-[60vh] overflow-y-auto">
                {!query.trim() && !loading && (
                  <p className="text-gray-400 text-[14px] font-light">
                    {t('common.searchHint')}
                  </p>
                )}

                {loading && (
                  <p className="text-gray-400 text-[14px] font-light">{t('common.loading')}</p>
                )}

                {showNoResult && (
                  <p className="text-gray-400 text-[14px] font-light">{t('common.searchNoResult')}</p>
                )}

                {hasResults && (
                  <div className="space-y-8">
                    {results.pages.length > 0 && (
                      <section>
                        <h3 className="text-[11px] font-semibold tracking-widest uppercase text-gray-400 mb-3">
                          {t('common.searchPages')} ({results.pages.length})
                        </h3>
                        <div className="space-y-1">
                          {results.pages.map((p) => (
                            <button
                              key={p.path}
                              onClick={() => {
                                navigate(p.path);
                                onClose();
                              }}
                              className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left group"
                            >
                              <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                                <ArrowRight className="w-4 h-4 text-gray-400 rotate-45" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-[14px] font-medium text-gray-900">
                                  {p.label}
                                </div>
                                <div className="text-[12px] text-gray-400 truncate">
                                  {p.path === '/' ? '' : p.path}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition-colors flex-shrink-0" />
                            </button>
                          ))}
                        </div>
                      </section>
                    )}

                    {results.products.length > 0 && (
                      <section>
                        <h3 className="text-[11px] font-semibold tracking-widest uppercase text-gray-400 mb-3">
                          {t('common.searchProducts')} ({results.products.length})
                        </h3>
                        <div className="space-y-1">
                          {results.products.slice(0, 6).map((p) => (
                            <button
                              key={p.id}
                              onClick={() => {
                                navigate('/products');
                                onClose();
                              }}
                              className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left group"
                            >
                              {p.image ? (
                                <img
                                  src={assetUrl(p.image)}
                                  alt=""
                                  className="w-12 h-12 object-cover rounded bg-gray-100 flex-shrink-0"
                                />
                              ) : (
                                <div className="w-12 h-12 bg-gray-100 rounded flex-shrink-0" />
                              )}
                              <div className="flex-1 min-w-0">
                                <div className="text-[14px] font-medium text-gray-900 truncate">
                                  {p.name}
                                </div>
                                <div className="text-[12px] text-gray-400 truncate">{p.category}</div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition-colors flex-shrink-0" />
                            </button>
                          ))}
                        </div>
                      </section>
                    )}

                    {results.news.length > 0 && (
                      <section>
                        <h3 className="text-[11px] font-semibold tracking-widest uppercase text-gray-400 mb-3">
                          {t('common.searchNews')} ({results.news.length})
                        </h3>
                        <div className="space-y-1">
                          {results.news.slice(0, 6).map((n) => (
                            <button
                              key={n.id}
                              onClick={() => {
                                navigate('/news');
                                onClose();
                              }}
                              className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left group"
                            >
                              {n.img ? (
                                <img
                                  src={assetUrl(n.img)}
                                  alt=""
                                  className="w-12 h-12 object-cover rounded bg-gray-100 flex-shrink-0"
                                />
                              ) : (
                                <div className="w-12 h-12 bg-gray-100 rounded flex-shrink-0" />
                              )}
                              <div className="flex-1 min-w-0">
                                <div className="text-[14px] font-medium text-gray-900 truncate">
                                  {n.title}
                                </div>
                                <div className="text-[12px] text-gray-400 truncate">
                                  {n.date} · {n.category}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition-colors flex-shrink-0" />
                            </button>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
