/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { ProductsPage } from './components/ProductsPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { SupportPage } from './components/SupportPage';
import { NewsPage } from './components/NewsPage';
import { AboutPage } from './components/AboutPage';
import { SustainabilityPage } from './components/SustainabilityPage';
import { PrivacyPage } from './components/PrivacyPage';
import { LegalPage } from './components/LegalPage';
import { Footer } from './components/Footer';

function ScrollToTop() {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    // 只在路由真正切换时回到顶部，避免页面首次加载/刷新时自动跳顶
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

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
      <div className="min-h-screen bg-page font-sans text-gray-900 selection:bg-[#0D9488] selection:text-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/sustainability" element={<SustainabilityPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/legal" element={<LegalPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
