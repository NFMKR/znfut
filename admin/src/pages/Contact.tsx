import { useEffect, useState } from 'react';
import api from '../api';
import Modal from '../components/Modal';
import DataTable from '../components/DataTable';

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  company: string;
  content: string;
  ip_address: string;
  is_read: number;
  created_at: string;
}

export default function Contact() {
  const [items, setItems] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ContactMessage | null>(null);
  const [filterRead, setFilterRead] = useState<boolean | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filterRead !== null) {
        params.set('is_read', String(filterRead));
      }
      const { data } = await api.get(`/contact?${params.toString()}`);
      setItems(data.data || data);
    } catch (error) {
      console.error('加载留言失败:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [filterRead]);

  const openDetail = (item: ContactMessage) => {
    setSelectedItem(item);
    setModal(true);
    if (!item.is_read) {
      api.put(`/contact/${item.id}`, { is_read: true }).catch(() => {});
    }
  };

  const markAsRead = async (id: number, isRead: boolean) => {
    await api.put(`/contact/${id}`, { is_read: isRead });
    load();
  };

  const remove = async (id: number) => {
    if (!confirm('确定删除该留言？')) return;
    await api.delete(`/contact/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-3">投诉建议管理</h1>
          <div className="w-10 h-[2px] bg-brand"></div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFilterRead(null)}
            className={`px-4 py-2 text-[13px] font-medium rounded-lg transition-colors ${
              filterRead === null
                ? 'bg-gray-900 text-white'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            全部
          </button>
          <button
            onClick={() => setFilterRead(false)}
            className={`px-4 py-2 text-[13px] font-medium rounded-lg transition-colors ${
              filterRead === false
                ? 'bg-gray-900 text-white'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            未读
          </button>
          <button
            onClick={() => setFilterRead(true)}
            className={`px-4 py-2 text-[13px] font-medium rounded-lg transition-colors ${
              filterRead === true
                ? 'bg-gray-900 text-white'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            已读
          </button>
        </div>
      </div>

      <DataTable
        loading={loading}
        data={items}
        columns={[
          {
            key: 'name',
            label: '姓名',
            width: '120px',
          },
          {
            key: 'email',
            label: '邮箱',
            width: '200px',
          },
          {
            key: 'company',
            label: '公司名称',
            width: '150px',
            render: (item) => (item.company || <span className="text-gray-400">-</span>),
          },
          {
            key: 'content',
            label: '留言内容',
            render: (item) => (
              <span className="line-clamp-2 max-w-xl text-gray-600">{item.content}</span>
            ),
          },
          {
            key: 'is_read',
            label: '状态',
            width: '100px',
            render: (item) => (
              <span
                className={`inline-flex px-2.5 py-1 rounded-full text-[12px] font-medium ${
                  item.is_read ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
                }`}
              >
                {item.is_read ? '已读' : '未读'}
              </span>
            ),
          },
          {
            key: 'created_at',
            label: '提交时间',
            width: '180px',
            render: (item) => {
              const date = new Date(item.created_at);
              return date.toLocaleString('zh-CN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              });
            },
          },
          {
            key: 'actions',
            label: '操作',
            width: '200px',
            render: (item) => (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => openDetail(item)}
                  className="text-[13px] text-gray-600 hover:text-brand transition-colors"
                >
                  查看
                </button>
                <button
                  onClick={() => markAsRead(item.id, !item.is_read)}
                  className="text-[13px] text-gray-600 hover:text-brand transition-colors"
                >
                  {item.is_read ? '标为未读' : '标为已读'}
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

      <Modal open={modal} onClose={() => setModal(false)} title="留言详情">
        {selectedItem && (
          <div className="space-y-6">
            <div>
              <label className="block text-[13px] font-medium text-gray-500 mb-2">姓名</label>
              <div className="text-[14px] text-gray-900">{selectedItem.name}</div>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-gray-500 mb-2">邮箱</label>
              <div className="text-[14px] text-gray-900">{selectedItem.email}</div>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-gray-500 mb-2">公司名称</label>
              <div className="text-[14px] text-gray-900">{selectedItem.company || '-'}</div>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-gray-500 mb-2">留言内容</label>
              <div className="text-[14px] text-gray-900 leading-relaxed whitespace-pre-wrap">
                {selectedItem.content}
              </div>
            </div>
            <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
              <div>
                <label className="block text-[13px] font-medium text-gray-500 mb-1">提交时间</label>
                <div className="text-[13px] text-gray-600">
                  {new Date(selectedItem.created_at).toLocaleString('zh-CN')}
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-500 mb-1">IP地址</label>
                <div className="text-[13px] text-gray-600">{selectedItem.ip_address || '-'}</div>
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-500 mb-1">状态</label>
                <div
                  className={`inline-flex px-2.5 py-1 rounded-full text-[12px] font-medium ${
                    selectedItem.is_read
                      ? 'bg-green-50 text-green-700'
                      : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  {selectedItem.is_read ? '已读' : '未读'}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-6">
              <button
                type="button"
                onClick={() => {
                  markAsRead(selectedItem.id, !selectedItem.is_read);
                  setSelectedItem({ ...selectedItem, is_read: selectedItem.is_read ? 0 : 1 });
                }}
                className="px-5 py-2.5 text-[13px] font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {selectedItem.is_read ? '标为未读' : '标为已读'}
              </button>
              <button
                type="button"
                onClick={() => setModal(false)}
                className="px-5 py-2.5 text-[13px] font-medium text-white bg-gray-900 rounded-lg hover:bg-brand transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
