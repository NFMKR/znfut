import { useEffect, useState } from 'react';
import api from '../api';
import Modal from '../components/Modal';
import Field from '../components/Field';
import DataTable from '../components/DataTable';
import TranslationsField from '../components/TranslationsField';

interface Milestone {
  id: number;
  year: string;
  text: string;
  translations?: string | Record<string, Record<string, string>>;
  sort_order: number;
}

const empty = {
  year: '',
  text: '',
  translations: {} as Record<string, Record<string, string>>,
  sort_order: 0,
};

export default function Milestones() {
  const [items, setItems] = useState<Milestone[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ ...empty });
  const [editId, setEditId] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/milestones');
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

  const openEdit = (item: Milestone) => {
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
      year: item.year,
      text: item.text,
      translations,
      sort_order: item.sort_order,
    });
    setModal(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      await api.put(`/milestones/${editId}`, form);
    } else {
      await api.post('/milestones', form);
    }
    setModal(false);
    load();
  };

  const remove = async (id: number) => {
    if (!confirm('确定删除？')) return;
    await api.delete(`/milestones/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">发展历程</h1>
          <div className="w-10 h-[2px] bg-brand"></div>
        </div>
        <button
          onClick={openAdd}
          className="px-5 py-2.5 bg-gray-900 text-white text-[13px] font-medium rounded-lg hover:bg-brand transition-colors"
        >
          新增节点
        </button>
      </div>

      <DataTable
        loading={loading}
        data={items}
        columns={[
          { key: 'year', label: '年份', width: '120px', render: (item) => <span className="font-medium text-gray-900">{item.year}</span> },
          {
            key: 'text',
            label: '内容',
            render: (item) => <span className="line-clamp-1 max-w-2xl text-gray-600">{item.text}</span>,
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

      <Modal open={modal} onClose={() => setModal(false)} title={editId ? '编辑节点' : '新增节点'}>
        <form onSubmit={save}>
          <Field label="年份" value={form.year} onChange={(v) => setForm({ ...form, year: v })} />
          <Field label="内容" value={form.text} onChange={(v) => setForm({ ...form, text: v })} textarea />
          <TranslationsField
            fields={[{ key: 'text', label: '内容', textarea: true }]}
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
