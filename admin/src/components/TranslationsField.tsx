import { useState } from 'react';
import { ChevronDown, ChevronRight, Languages } from 'lucide-react';

interface TranslationsFieldProps {
  /** 可翻译字段定义：字段名 → 显示标签 */
  fields: { key: string; label: string; textarea?: boolean }[];
  /** translations 对象，结构 { en: { title: ... }, ja: { title: ... } } */
  value: Record<string, Record<string, string>> | undefined | null;
  onChange: (value: Record<string, Record<string, string>>) => void;
}

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'ja', label: '日本語' },
];

export default function TranslationsField({ fields, value = {}, onChange }: TranslationsFieldProps) {
  const [expanded, setExpanded] = useState(false);

  const update = (lang: string, key: string, v: string) => {
    const next = { ...value };
    if (!next[lang]) next[lang] = {};
    next[lang][key] = v;
    onChange(next);
  };

  return (
    <div className="mb-5 border border-gray-200 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <span className="flex items-center gap-2 text-[13px] font-medium text-gray-700">
          <Languages className="w-4 h-4 text-gray-500" />
          多语言翻译（可选）
        </span>
        {expanded ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
      </button>

      {expanded && (
        <div className="p-4 space-y-5">
          {LANGS.map((lang) => (
            <div key={lang.code} className="border-l-2 border-brand/40 pl-4">
              <div className="text-[12px] font-semibold text-gray-600 uppercase tracking-wide mb-3">
                {lang.label}
              </div>
              <div className="space-y-3">
                {fields.map((field) => (
                  <div key={field.key}>
                    <label className="block text-[12px] text-gray-500 mb-1">{field.label}</label>
                    {field.textarea ? (
                      <textarea
                        value={value?.[lang.code]?.[field.key] || ''}
                        onChange={(e) => update(lang.code, field.key, e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 rounded-md border border-gray-200 text-[14px] text-gray-900 placeholder-gray-300 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                        placeholder={`留空则显示中文原值`}
                      />
                    ) : (
                      <input
                        type="text"
                        value={value?.[lang.code]?.[field.key] || ''}
                        onChange={(e) => update(lang.code, field.key, e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-gray-200 text-[14px] text-gray-900 placeholder-gray-300 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                        placeholder={`留空则显示中文原值`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p className="text-[12px] text-gray-400 leading-relaxed">
            提示：英文/日文为空时，官网对应语言将显示中文内容。建议填写以提供完整的多语言体验。
          </p>
        </div>
      )}
    </div>
  );
}
