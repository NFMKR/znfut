import { useEffect, useState } from 'react';
import api, { assetUrl } from '../api';
import Modal from '../components/Modal';
import Field from '../components/Field';
import ImageUpload from '../components/ImageUpload';
import DataTable from '../components/DataTable';
import TranslationsField from '../components/TranslationsField';

const CATEGORIES = ['公司动态', '行业资讯', '项目案例', '国家相关政策'];

interface NewsItem {
  id: number;
  date: string;
  category: string;
  title: string;
  desc: string;
  img: string;
  translations?: string | Record<string, Record<string, string>>;
  sort_order: number;
  is_active: number;
}

const empty = {
  date: '',
  category: '公司动态',
  title: '',
  desc: '',
  img: '',
  translations: {} as Record<string, Record<string, string>>,
  sort_order: 0,
  is_active: true,
};

export default function News() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ ...empty });
  const [editId, setEditId] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/news');
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditId(null);
    setForm({ ...empty });
    setModal(true);
  };

  const openEdit = (item: NewsItem) => {
    setEditId(item.id);
    let translations = {};
    if (item.translations) {
      try {
        translations = typeof item.translations === 'string' ? JSON.parse(item.translations) : item.translations;
      } catch {
        translations = {};
      }
    }
    setForm({
      date: item.date,
      category: item.category || '公司动态',
      title: item.title,
      desc: item.desc,
      img: item.img,
      translations,
      sort_order: item.sort_order,
      is_active: !!item.is_active,
    });
    setModal(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      await api.put(`/news/${editId}`, form);
    } else {
      await api.post('/news', form);
    }
    setModal(false);
    load();
  };

  const remove = async (id: number) => {
    if (!confirm('确定删除？')) return;
    await api.delete(`/news/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">新闻动态</h1>
          <div className="w-10 h-[2px] bg-brand"></div>
        </div>
        <button
          onClick={openAdd}
          className="px-5 py-2.5 bg-gray-900 text-white text-[13px] font-medium rounded-lg hover:bg-brand transition-colors"
        >
          新增新闻动态
        </button>
      </div>

      <DataTable
        loading={loading}
        data={items}
        columns={[
          { key: 'date', label: '日期', width: '130px' },
          { key: 'category', label: '分类', width: '120px' },
          {
            key: 'title',
            label: '标题',
            render: (item) => <span className="line-clamp-1 max-w-md">{item.title}</span>,
          },
          {
            key: 'img',
            label: '图片',
            width: '120px',
            render: (item) =>
              item.img ? (
                <img
                  src={assetUrl(item.img)}
                  alt=""
                  className="w-20 h-12 object-cover rounded-md border border-gray-100"
                />
              ) : (
                <span className="text-gray-400">-</span>
              ),
          },
          { key: 'sort_order', label: '排序', width: '90px' },
          {
            key: 'is_active',
            label: '状态',
            width: '100px',
            render: (item) => (
              <span
                className={`inline-flex px-2.5 py-1 rounded-full text-[12px] font-medium ${
                  item.is_active ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                }`}
              >
                {item.is_active ? '启用' : '禁用'}
              </span>
            ),
          },
          {
            key: 'actions',
            label: '操作',
            width: '140px',
            render: (item) => (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => openEdit(item)}
                  className="text-[13px] text-gray-600 hover:text-brand transition-colors"
                >
                  编辑
                </button>
                <button
                  onClick={() => remove(item.id)}
                  className="text-[13px] text-gray-600 hover:text-red-600 transition-colors"
                >
                  删除
                </button>
              </div>
            ),
          },
        ]}
      />

      <Modal open={modal} onClose={() => setModal(false)} title={editId ? '编辑新闻动态' : '新增新闻动态'}>
        <form onSubmit={save}>
          <Field label="日期" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
          <div className="mb-5">
            <label className="block text-[13px] font-medium text-gray-700 mb-2">分类</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 text-[15px] text-gray-900 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors bg-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <Field label="标题" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
          <Field label="摘要" value={form.desc} onChange={(v) => setForm({ ...form, desc: v })} textarea />
          <ImageUpload
            label="新闻图片"
            value={form.img}
            onChange={(v) => setForm({ ...form, img: v })}
          />
          <TranslationsField
            fields={[
              { key: 'title', label: '标题' },
              { key: 'desc', label: '摘要', textarea: true },
            ]}
            value={form.translations}
            onChange={(v) => setForm({ ...form, translations: v })}
          />
          <Field
            label="排序"
            value={String(form.sort_order)}
            onChange={(v) => setForm({ ...form, sort_order: Number(v) })}
            type="number"
          />
          <label className="flex items-center gap-3 mb-6 text-[14px] text-gray-700">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
              className="w-4 h-4 text-brand border-gray-300 rounded focus:ring-brand"
            />
            启用
          </label>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setModal(false)}
              className="px-5 py-2.5 text-[13px] font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-[13px] font-medium text-white bg-gray-900 rounded-lg hover:bg-brand transition-colors"
            >
              保存
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
