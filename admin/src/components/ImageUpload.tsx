import { useState, useRef } from 'react';
import api, { assetUrl } from '../api';

interface ImageUploadProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
}

export default function ImageUpload({ label = '图片', value, onChange }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('请选择图片文件');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onChange(data.url);
    } catch (err: any) {
      alert(err.response?.data?.error || '上传失败');
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <div className="mb-5">
      <label className="block text-[13px] font-medium text-gray-700 mb-2">{label}</label>

      {value ? (
        <div className="relative inline-block mb-3 group">
          <img
            src={assetUrl(value)}
            alt=""
            className="w-40 h-24 object-cover rounded-lg border border-gray-200"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-[12px] opacity-0 group-hover:opacity-100 transition-opacity"
          >
            ×
          </button>
        </div>
      ) : null}

      <div className="flex items-center gap-3 mb-3">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="px-4 py-2.5 bg-gray-900 text-white text-[13px] font-medium rounded-lg hover:bg-brand transition-colors disabled:opacity-60"
        >
          {uploading ? '上传中...' : '上传图片'}
        </button>
        {uploading && (
          <span className="w-4 h-4 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin"></span>
        )}
      </div>

      <div className="text-[12px] text-gray-400 mb-2">或填写图片 URL</div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="https://..."
        className="w-full px-4 py-3 rounded-lg border border-gray-200 text-[15px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
      />
    </div>
  );
}
