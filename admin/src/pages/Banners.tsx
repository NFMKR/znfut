import { useEffect, useState } from 'react';
import api, { assetUrl } from '../api';
import Modal from '../components/Modal';
import Field from '../components/Field';
import ImageUpload from '../components/ImageUpload';
import DataTable from '../components/DataTable';
import TranslationsField from '../components/TranslationsField';

interface Banner {
  id: number;
  key: string;
  title: string;
  subtitle: string;
  image: string;
  cta_text: string;
  cta_link: string;
  translations?: string | Record<string, Record<string, string>>;
  sort_order: number;
  is_active: number;
}

const PAGE_OPTIONS = [
  { label: '首页', value: '/' },
  { label: '关于我们', value: '/about' },
  { label: '产品与解决方案', value: '/solutions' },
  { label: '售电业务', value: '/solutions/electricity-sales' },
  { label: '电力交易托管', value: '/solutions/trading-trusteeship' },
  { label: '绿电绿证交易', value: '/solutions/green-certificates' },
  { label: '零碳工厂', value: '/solutions/zero-carbon-factory' },
  { label: '虚拟电厂', value: '/solutions/virtual-power-plant' },
  { label: '电力运维托管', value: '/solutions/om-management' },
  { label: '新能源投资运营', value: '/solutions/new-energy-investment' },
  { label: 'ESG 可持续发展', value: '/solutions/esg-sustainability' },
  { label: '研发技术', value: '/rd' },
  { label: '服务', value: '/service' },
  { label: '服务支持', value: '/support' },
  { label: '新闻动态', value: '/news' },
  { label: '联系我们', value: '/contact' },
  { label: '商城', value: '/mall' },
];

const TABS = [
  { key: 'home', label: '首页横幅' },
  { key: 'products', label: '产品与解决方案页横幅' },
  { key: 'rd', label: '研发技术页横幅' },
  { key: 'service', label: '服务页横幅' },
  { key: 'support', label: '服务支持页横幅' },
  { key: 'news', label: '新闻中心页横幅' },
  { key: 'about', label: '关于我们页横幅' },
  { key: 'contact', label: '联系我们页横幅' },
  { key: 'mall', label: '商城页横幅' },
];

const empty = {
  key: 'home',
  title: '',
  subtitle: '',
  image: '',
  cta_text: '',
  cta_link: '',
  translations: {} as Record<string, Record<string, string>>,
  sort_order: 0,
  is_active: true,
};

export default function Banners() {
  const [items, setItems] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ ...empty });
  const [editId, setEditId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState('home');

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/banners');
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditId(null);
    setForm({ ...empty, key: activeTab });
    setModal(true);
  };

  const openEdit = (item: Banner) => {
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
      key: item.key,
      title: item.title,
      subtitle: item.subtitle,
      image: item.image,
      cta_text: item.cta_text,
      cta_link: item.cta_link,
      translations,
      sort_order: item.sort_order,
      is_active: !!item.is_active,
    });
    setModal(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, key: activeTab };
    if (editId) {
      await api.put(`/banners/${editId}`, payload);
    } else {
      await api.post('/banners', payload);
    }
    setModal(false);
    load();
  };

  const remove = async (id: number) => {
    if (!confirm('确定删除？')) return;
    await api.delete(`/banners/${id}`);
    load();
  };

  const filteredItems = items.filter((item) => item.key === activeTab);
  const activeLabel = TABS.find((t) => t.key === activeTab)?.label || activeTab;

  return (
    <div>
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">横幅管理</h1>
          <div className="w-10 h-[2px] bg-brand"></div>
        </div>
        <button
          onClick={openAdd}
          className="px-5 py-2.5 bg-gray-900 text-white text-[13px] font-medium rounded-lg hover:bg-brand transition-colors"
        >
          新增{activeLabel}
        </button>
      </div>

      <div className="flex gap-2 mb-8 border-b border-gray-100">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-3 text-[13px] font-medium transition-colors relative ${
              activeTab === tab.key ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab.label}
            {activeTab === tab.key && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand rounded-full"></span>
            )}
          </button>
        ))}
      </div>

      <DataTable
        loading={loading}
        data={filteredItems}
        columns={[
          { key: 'title', label: '标题' },
          {
            key: 'image',
            label: '图片',
            width: '120px',
            render: (item) =>
              item.image ? (
                <img
                  src={assetUrl(item.image)}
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

      <Modal open={modal} onClose={() => setModal(false)} title={editId ? `编辑${activeLabel}` : `新增${activeLabel}`}>
        <form onSubmit={save}>
          <Field label="标题" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
          <Field
            label="副标题"
            value={form.subtitle}
            onChange={(v) => setForm({ ...form, subtitle: v })}
            textarea
          />
          <ImageUpload
            label="图片"
            value={form.image}
            onChange={(v) => setForm({ ...form, image: v })}
          />
          {activeTab === 'home' && (
            <>
              <Field
                label="按钮文字"
                value={form.cta_text}
                onChange={(v) => setForm({ ...form, cta_text: v })}
              />
              <div className="mb-5">
                <label className="block text-[13px] font-medium text-gray-700 mb-2">按钮链接</label>
                <select
                  value={form.cta_link}
                  onChange={(e) => setForm({ ...form, cta_link: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 text-[15px] text-gray-900 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors bg-white"
                >
                  <option value="">请选择跳转页面</option>
                  {PAGE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
          <TranslationsField
            fields={[
              { key: 'title', label: '标题' },
              { key: 'subtitle', label: '副标题', textarea: true },
              ...(activeTab === 'home' ? [{ key: 'cta_text', label: '按钮文字' }] : []),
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
