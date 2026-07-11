import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';
import api from '../api';

async function importPublicKey(pem: string) {
  const pemHeader = '-----BEGIN PUBLIC KEY-----';
  const pemFooter = '-----END PUBLIC KEY-----';
  const pemContents = pem.replace(pemHeader, '').replace(pemFooter, '').replace(/\s/g, '');
  const binaryDerString = window.atob(pemContents);
  const binaryDer = new Uint8Array(binaryDerString.length);
  for (let i = 0; i < binaryDerString.length; i++) {
    binaryDer[i] = binaryDerString.charCodeAt(i);
  }

  return crypto.subtle.importKey(
    'spki',
    binaryDer.buffer,
    { name: 'RSA-OAEP', hash: 'SHA-256' },
    false,
    ['encrypt']
  );
}

async function encryptPayload(pem: string, payload: Record<string, string>) {
  const key = await importPublicKey(pem);
  const encoded = new TextEncoder().encode(JSON.stringify(payload));
  const encrypted = await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, key, encoded);
  const bytes = new Uint8Array(encrypted);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaId, setCaptchaId] = useState('');
  const [captchaImage, setCaptchaImage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const loadCaptcha = async () => {
    try {
      setCaptcha('');
      const { data } = await api.get('/auth/captcha');
      setCaptchaId(data.captchaId);
      setCaptchaImage(data.image);
    } catch (err) {
      console.error('加载验证码失败', err);
    }
  };

  useEffect(() => {
    loadCaptcha();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 1. 获取一次性公钥
      const { data: keyData } = await api.get('/auth/public-key');

      // 2. 加密登录数据
      const encrypted = await encryptPayload(keyData.publicKey, {
        username: username.trim(),
        password,
        captcha: captcha.trim(),
      });

      // 3. 提交加密数据
      const { data } = await api.post('/auth/login', {
        keyId: keyData.keyId,
        captchaId,
        data: encrypted,
      });

      login(data.token);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error || '登录失败');
      loadCaptcha();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[420px] bg-white rounded-xl p-10 shadow-sm border border-gray-100"
      >
        <div className="mb-10">
          <h1 className="text-2xl font-medium text-gray-900 tracking-tight mb-3">后台登录</h1>
          <p className="text-sm text-gray-500 font-light">中能未来内容管理系统</p>
        </div>

        {error && (
          <div className="mb-6 px-4 py-3 rounded-lg bg-red-50 text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="block text-[13px] font-medium text-gray-700 mb-2">用户名</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="username"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 text-[15px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
              placeholder="请输入用户名"
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium text-gray-700 mb-2">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 text-[15px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
              placeholder="请输入密码"
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium text-gray-700 mb-2">验证码</label>
            <div className="flex gap-3">
              <input
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
                required
                maxLength={6}
                className="flex-1 px-4 py-3 rounded-lg border border-gray-200 text-[15px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                placeholder="请输入验证码"
              />
              {captchaImage ? (
                <button
                  type="button"
                  onClick={loadCaptcha}
                  className="w-[120px] h-[46px] rounded-lg border border-gray-200 overflow-hidden flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors"
                  title="点击刷新验证码"
                >
                  <img src={captchaImage} alt="验证码" className="w-full h-full object-contain" />
                </button>
              ) : (
                <div className="w-[120px] h-[46px] rounded-lg border border-gray-200 bg-gray-50" />
              )}
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-8 py-3.5 bg-gray-900 text-white text-[14px] font-medium rounded-lg hover:bg-brand transition-colors disabled:opacity-60"
        >
          {loading ? '登录中...' : '登录'}
        </button>
      </form>
    </div>
  );
}
