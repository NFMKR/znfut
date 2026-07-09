import { useEffect, useState } from 'react';
import { Image, Layers, Package, Newspaper, History, MessageSquare } from 'lucide-react';
import api from '../api';

interface Stats {
  categories: number;
  products: number;
  banners: number;
  news: number;
  milestones: number;
  messages: number;
  unreadMessages: number;
}

const cards = [
  { key: 'categories' as keyof Stats, label: '产品分类', icon: Layers },
  { key: 'products' as keyof Stats, label: '产品条目', icon: Package },
  { key: 'banners' as keyof Stats, label: '横幅', icon: Image },
  { key: 'news' as keyof Stats, label: '新闻', icon: Newspaper },
  { key: 'milestones' as keyof Stats, label: '发展历程', icon: History },
  { key: 'messages' as keyof Stats, label: '留言', icon: MessageSquare },
];

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    async function load() {
      const [cats, prods, banners, news, milestones, messages] = await Promise.all([
        api.get('/categories'),
        api.get('/products'),
        api.get('/banners'),
        api.get('/news'),
        api.get('/milestones'),
        api.get('/contact/count'),
      ]);
      setStats({
        categories: cats.data.length,
        products: prods.data.length,
        banners: banners.data.length,
        news: news.data.length,
        milestones: milestones.data.length,
        messages: messages.data.total || 0,
        unreadMessages: messages.data.unread || 0,
      });
    }
    load().catch(() => {});
  }, []);

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">仪表盘</h1>
        <div className="w-10 h-[2px] bg-brand"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {cards.map((card) => {
          const value = stats ? stats[card.key] : '-';
          const isMessageCard = card.key === 'messages';
          return (
            <div
              key={card.key}
              className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[160px]"
            >
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-900 mb-6">
                <card.icon size={20} />
              </div>
              <div>
                <div className="text-3xl font-medium text-gray-900 mb-2">
                  {value}
                  {isMessageCard && stats && stats.unreadMessages > 0 && (
                    <span className="ml-2 text-sm font-medium text-[#0D9488]">
                      ({stats.unreadMessages}未读)
                    </span>
                  )}
                </div>
                <div className="text-[13px] text-gray-500 font-light tracking-wide">{card.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
