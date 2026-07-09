import { useEffect, useState } from 'react';
import { Plus, Trash2, Users as UsersIcon } from 'lucide-react';
import api from '../api';
import Modal from '../components/Modal';
import Field from '../components/Field';

interface User {
  id: number;
  username: string;
  created_at: string;
}

function getCurrentUserId(): number | null {
  const token = localStorage.getItem('admin_token');
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.id ?? null;
  } catch {
    return null;
  }
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const currentUserId = getCurrentUserId();

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (err: any) {
      setError(err.response?.data?.error || '加载失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setUsername('');
    setPassword('');
    setError('');
    setModal(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('用户名和密码不能为空');
      return;
    }
    if (password.length < 6) {
      setError('密码长度不能少于6位');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await api.post('/users', { username, password });
      setModal(false);
      load();
    } catch (err: any) {
      setError(err.response?.data?.error || '创建失败');
    } finally {
      setSubmitting(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm('确定删除该用户？此操作不可恢复。')) return;
    try {
      await api.delete(`/users/${id}`);
      load();
    } catch (err: any) {
      alert(err.response?.data?.error || '删除失败');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-medium text-gray-900 tracking-tight mb-1">用户管理</h1>
          <p className="text-sm text-gray-500 font-light">管理系统后台登录账号</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-[13px] font-medium rounded-lg hover:bg-black transition-colors"
        >
          <Plus size={16} />
          新增用户
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-gray-500 text-sm">
          加载中...
        </div>
      ) : users.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 border border-dashed border-gray-200 rounded-xl">
          <UsersIcon size={40} className="mb-4 text-gray-300" />
          <p className="text-sm">暂无用户</p>
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-[13px] font-medium text-gray-700">用户名</th>
                <th className="px-6 py-4 text-[13px] font-medium text-gray-700">创建时间</th>
                <th className="px-6 py-4 text-[13px] font-medium text-gray-700 w-32">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-[15px] text-gray-900 font-medium">{user.username}</td>
                  <td className="px-6 py-4 text-[14px] text-gray-500 font-light">
                    {new Date(user.created_at).toLocaleString('zh-CN')}
                  </td>
                  <td className="px-6 py-4">
                    {user.id === currentUserId ? (
                      <span className="text-[13px] text-gray-400">当前账号</span>
                    ) : (
                      <button
                        onClick={() => remove(user.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] text-red-700 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
                      >
                        <Trash2 size={14} />
                        删除
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title="新增用户">
        <form onSubmit={save}>
          {error && (
            <div className="mb-5 px-4 py-3 rounded-lg bg-red-50 text-red-700 text-sm">
              {error}
            </div>
          )}
          <Field
            label="用户名"
            value={username}
            onChange={setUsername}
            placeholder="请输入用户名"
          />
          <Field
            label="密码"
            value={password}
            onChange={setPassword}
            type="password"
            placeholder="请输入密码，至少6位"
          />
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setModal(false)}
              className="px-5 py-2.5 text-[14px] font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:border-gray-400 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 text-[14px] font-medium text-white bg-gray-900 rounded-lg hover:bg-black transition-colors disabled:opacity-60"
            >
              {submitting ? '创建中...' : '创建'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
