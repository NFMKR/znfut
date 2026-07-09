import { useEffect, useState } from 'react';
import api, { assetUrl } from '../api';
import Modal from '../components/Modal';
import Field from '../components/Field';
import ImageUpload from '../components/ImageUpload';
import DataTable from '../components/DataTable';
import TranslationsField from '../components/TranslationsField';

interface Product {
  id: number;
  core_business_id: number;
  category: string;
  name: string;
  image: string;
  desc: string;
  translations?: string | Record<string, Record<string, string>>;
  sort_order: number;
}

interface CoreBusinessOption {
  id: number;
  title: string;
}

const empty = {
  core_business_id: 0,
  name: '',
  image: '',
  desc: '',
  translations: {} as Record<string, Record<string, string>>,
  sort_order: 0,
};

export default function Products() {
  const [items, setItems] = useState<Product[]>([]);
  const [businesses, setBusinesses] = useState<CoreBusinessOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ ...empty });
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [{ data: prods }, { data: biz }] = await Promise.all([
        api.get('/products'),
        api.get('/core-business'),
      ]);
      setItems(prods);
      setBusinesses(biz.filter((b: CoreBusinessOption & { is_active: number }) => b.is_active !== 0));
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || '加载失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditId(null);
    setForm({ ...empty });
    setModal(true);
  };

  const openEdit = (item: Product) => {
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
      core_business_id: item.core_business_id,
      name: item.name,
      image: item.image || '',
      desc: item.desc || '',
      translations,
      sort_order: item.sort_order,
    });
    setModal(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.core_business_id || !form.name.trim()) return;
    if (editId) {
      await api.put(`/products/${editId}`, form);
    } else {
      await api.post('/products', form);
    }
    setModal(false);
    load();
  };

  const remove = async (id: number) => {
    if (!confirm('确定删除？')) return;
    await api.delete(`/products/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">产品管理</h1>
          <div className="w-10 h-[2px] bg-brand"></div>
        </div>
        <button
          onClick={openAdd}
          className="px-5 py-2.5 bg-gray-900 text-white text-[13px] font-medium rounded-lg hover:bg-brand transition-colors"
        >
          新增产品
        </button>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-100 text-red-700 px-4 py-3 rounded-lg text-[13px]">
          加载失败：{error}
        </div>
      )}

      <DataTable
        loading={loading}
        data={items}
        columns={[
          { key: 'category', label: '所属业务' },
          { key: 'name', label: '产品名称' },
          {
            key: 'image',
            label: '产品图片',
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

      <Modal open={modal} onClose={() => setModal(false)} title={editId ? '编辑产品' : '新增产品'}>
        <form onSubmit={save}>
          <div className="mb-5">
            <label className="block text-[13px] font-medium text-gray-700 mb-2">所属核心业务</label>
            <select
              value={form.core_business_id || ''}
              onChange={(e) => setForm({ ...form, core_business_id: Number(e.target.value) })}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 text-[15px] text-gray-900 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors bg-white"
            >
              <option value="">请选择核心业务</option>
              {businesses.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title}
                </option>
              ))}
            </select>
          </div>

          <Field label="产品名称" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <ImageUpload
            label="产品图片"
            value={form.image}
            onChange={(v) => setForm({ ...form, image: v })}
          />
          <Field
            label="产品描述"
            value={form.desc}
            onChange={(v) => setForm({ ...form, desc: v })}
            textarea
          />
          <TranslationsField
            fields={[
              { key: 'name', label: '产品名称' },
              { key: 'desc', label: '产品描述', textarea: true },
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

          <div className="flex justify-end gap-3 pt-2">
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
