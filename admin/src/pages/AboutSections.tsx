import { useEffect, useState } from 'react';
import api from '../api';
import Modal from '../components/Modal';
import Field from '../components/Field';
import DataTable from '../components/DataTable';
import TranslationsField from '../components/TranslationsField';

interface AboutSection {
  id: number;
  section_key: string;
  item_key: string;
  title: string;
  content: string;
  value: string;
  image: string;
  translations?: string | Record<string, Record<string, string>>;
  sort_order: number;
  is_active: number;
}

const SECTION_TABS = [
  { key: 'stats', label: '四个指标' },
  { key: 'story', label: '企业简介' },
  { key: 'vision', label: '企业愿景' },
  { key: 'values', label: '价值观' },
  { key: 'mission', label: '使命' },
];

const empty = {
  section_key: 'stats',
  item_key: '',
  title: '',
  content: '',
  value: '',
  image: '',
  translations: {} as Record<string, Record<string, string>>,
  sort_order: 0,
  is_active: true,
};

export default function AboutSections() {
  const [items, setItems] = useState<AboutSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ ...empty });
  const [editId, setEditId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState('stats');

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/about-sections');
      setItems(Array.isArray(data) ? data : []);
    } catch {
      setItems([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditId(null);
    setForm({ ...empty, section_key: activeTab });
    setModal(true);
  };

  const openEdit = (item: AboutSection) => {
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
      section_key: item.section_key,
      item_key: item.item_key || '',
      title: item.title || '',
      content: item.content || '',
      value: item.value || '',
      image: item.image || '',
      translations,
      sort_order: item.sort_order,
      is_active: !!item.is_active,
    });
    setModal(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, section_key: activeTab };
    if (editId) {
      await api.put(`/about-sections/${editId}`, payload);
    } else {
      await api.post('/about-sections', payload);
    }
    setModal(false);
    load();
  };

  const remove = async (id: number) => {
    if (!confirm('确定删除？')) return;
    await api.delete(`/about-sections/${id}`);
    load();
  };

  const filteredItems = items.filter((item) => item.section_key === activeTab);
  const activeLabel = SECTION_TABS.find((t) => t.key === activeTab)?.label || activeTab;
  const isStats = activeTab === 'stats';

  return (
    <div>
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">关于我们模块</h1>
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
        {SECTION_TABS.map((tab) => (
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
          ...(isStats ? [{ key: 'value', label: '数值' }] : []),
          ...(activeTab === 'story'
            ? [
                {
                  key: 'content',
                  label: '内容',
                  render: (item: AboutSection) => (
                    <span className="text-gray-500 truncate block max-w-xs">
                      {item.content ? item.content.replace(/\n/g, ' ').slice(0, 60) + (item.content.length > 60 ? '...' : '') : '-'}
                    </span>
                  ),
                },
              ]
            : []),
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
          {isStats && (
            <Field
              label="指标标识"
              value={form.item_key}
              onChange={(v) => setForm({ ...form, item_key: v })}
              placeholder="如 population、parentConcern"
            />
          )}
          <Field label="标题" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
          {isStats && (
            <Field label="数值" value={form.value} onChange={(v) => setForm({ ...form, value: v })} placeholder="如 1万+" />
          )}
          {activeTab !== 'stats' && (
            <Field
              label="内容"
              value={form.content}
              onChange={(v) => setForm({ ...form, content: v })}
              textarea
            />
          )}
          <TranslationsField
            fields={[
              { key: 'title', label: '标题' },
              ...(activeTab !== 'stats' ? [{ key: 'content', label: '内容', textarea: true as const }] : []),
              ...(isStats ? [{ key: 'value', label: '数值' }] : []),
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
