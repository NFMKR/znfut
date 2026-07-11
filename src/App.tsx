/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { ProductsPage } from './components/ProductsPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { SolutionsIndexPage, SolutionDetailPage } from './components/SolutionsPage';
import { RDIndexPage, RDDetailPage } from './components/RDPage';
import { ComplaintPage } from './components/ComplaintPage';
import { ContactPage } from './components/ContactPage';
import { MallPage } from './components/MallPage';
import { NewsPage } from './components/NewsPage';
import { AboutPage } from './components/AboutPage';
import { PrivacyPage } from './components/PrivacyPage';
import { LegalPage } from './components/LegalPage';
import { Footer } from './components/Footer';

function ScrollToTop() {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    // 处理锚点跳转
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        const headerOffset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
      return;
    }

    // 只在路由真正切换时回到顶部，避免页面首次加载/刷新时自动跳顶
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.hash]);

  return null;
}

// 同步 document.title 和 <html lang> 到当前 i18n 语言
function useSyncDocumentTitle() {
  const { i18n, t } = useTranslation();
  useEffect(() => {
    document.title = t('common.siteTitle');
    document.documentElement.lang = i18n.language;
  }, [i18n.language, t]);
}

export default function App() {
  useSyncDocumentTitle();
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-page font-sans text-gray-900 selection:bg-brand selection:text-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/solutions" element={<SolutionsIndexPage />} />
            <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
            <Route path="/rd" element={<RDIndexPage />} />
            <Route path="/rd/:slug" element={<RDDetailPage />} />
            <Route path="/service" element={<ComplaintPage />} />
            <Route path="/service/complaint" element={<ComplaintPage />} />
            <Route path="/support" element={<Navigate to="/service" replace />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/mall" element={<MallPage />} />
            <Route path="/mall/shanghai-retail" element={<MallPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/legal" element={<LegalPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
