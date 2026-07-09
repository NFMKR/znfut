import { useEffect, useState } from 'react';
import i18n from '../i18n';

const API_URL = import.meta.env.VITE_API_URL || '/api';
const API_ORIGIN = API_URL.replace(/\/api\/?$/, '');

/** 将后端返回的相对路径（如 /uploads/xxx.png）转为绝对地址，跨域部署时需要 */
export function assetUrl(url: string | undefined | null): string {
  if (!url) return '';
  if (/^https?:\/\//.test(url)) return url;
  if (url.startsWith('/uploads/')) return `${API_ORIGIN}${url}`;
  return url;
}

export function useApiDataStatus<T>(path: string, fallback: T): { data: T; hasBackendData: boolean } {
  const [data, setData] = useState<T>(fallback);
  const [hasBackendData, setHasBackendData] = useState(false);
  const lang = i18n.language;

  useEffect(() => {
    let cancelled = false;

    const sep = path.includes('?') ? '&' : '?';
    fetch(`${API_URL}${path}${sep}lang=${lang}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((payload) => {
        if (cancelled) return;
        const hasData = Array.isArray(payload) ? payload.length > 0 : payload != null;
        if (hasData) {
          setData(payload);
          setHasBackendData(true);
        } else {
          setHasBackendData(false);
        }
      })
      .catch(() => {
        // 接口异常时保留兜底静态内容，标记为无后端数据
        setHasBackendData(false);
      });

    return () => {
      cancelled = true;
    };
  }, [path, lang]);

  return { data, hasBackendData };
}

export function useApiData<T>(path: string, fallback: T): T {
  return useApiDataStatus<T>(path, fallback).data;
}

interface Banner {
  id: number;
  key: string;
  title: string;
  subtitle: string;
  image: string;
  cta_text: string;
  cta_link: string;
  sort_order: number;
  is_active: number;
}

export function useBanner(key: string, fallback: Banner): Banner {
  const banners = useApiData<Banner[]>(`/banners/${key}`, [fallback]);
  return banners[0] || fallback;
}

interface PageContent {
  id: number;
  page_key: string;
  block_key: string;
  title: string;
  content: string;
  image: string;
  sort_order: number;
  is_active: number;
}

export function usePageContents(page: string, fallback: PageContent[]): PageContent[] {
  return useApiData<PageContent[]>(`/page-contents?page=${encodeURIComponent(page)}`, fallback);
}
