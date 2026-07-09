import { useEffect, useState } from 'react';
import api, { assetUrl } from '../api';
import Modal from '../components/Modal';
import Field from '../components/Field';
import ImageUpload from '../components/ImageUpload';
import DataTable from '../components/DataTable';
import TranslationsField from '../components/TranslationsField';

interface CoreBusiness {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  translations?: string | Record<string, Record<string, string>>;
  sort_order: number;
  is_active: number;
}

const empty = {
  title: '',
  subtitle: '',
  image: '',
  translations: {} as Record<string, Record<string, string>>,
  sort_order: 0,
  is_active: true,
};

export default function CoreBusinessPage() {
  const [items, setItems] = useState<CoreBusiness[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ ...empty });
  const [editId, setEditId] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/core-business');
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

  const openEdit = (item: CoreBusiness) => {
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
      title: item.title,
      subtitle: item.subtitle,
      image: item.image,
      translations,
      sort_order: item.sort_order,
      is_active: !!item.is_active,
    });
    setModal(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const payload = { ...form };
    if (editId) {
      await api.put(`/core-business/${editId}`, payload);
    } else {
      await api.post('/core-business', payload);
    }
    setModal(false);
    load();
  };

  const remove = async (id: number) => {
    if (!confirm('确定删除？关联的产品将失去分类。')) return;
    await api.delete(`/core-business/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">核心业务</h1>
          <div className="w-10 h-[2px] bg-brand"></div>
        </div>
        <button
          onClick={openAdd}
          className="px-5 py-2.5 bg-gray-900 text-white text-[13px] font-medium rounded-lg hover:bg-brand transition-colors"
        >
          新增业务
        </button>
      </div>

      <DataTable
        loading={loading}
        data={items}
        columns={[
          { key: 'title', label: '业务名称' },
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

      <Modal open={modal} onClose={() => setModal(false)} title={editId ? '编辑核心业务' : '新增核心业务'}>
        <form onSubmit={save}>
          <Field label="业务名称" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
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
          <TranslationsField
            fields={[
              { key: 'title', label: '业务名称' },
              { key: 'subtitle', label: '副标题', textarea: true },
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
