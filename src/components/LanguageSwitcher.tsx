import { useState, useRef, useEffect } from 'react';
import { Globe, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../i18n';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const current = SUPPORTED_LANGUAGES.find((l) => l.code === i18n.language)?.short || 'EN';

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 transition-colors p-2 text-[13px] font-medium"
      >
        <Globe className="w-4 h-4" strokeWidth={2} />
        <span>{current}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 bg-white border border-gray-100 shadow-lg rounded-lg py-2 min-w-[140px] z-50">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                i18n.changeLanguage(lang.code);
                setOpen(false);
              }}
              className="w-full flex items-center justify-between px-4 py-2 text-[13px] hover:bg-gray-50 transition-colors"
            >
              <span className={i18n.language === lang.code ? 'text-gray-900 font-medium' : 'text-gray-600'}>
                {lang.label}
              </span>
              {i18n.language === lang.code && <Check className="w-3.5 h-3.5 text-gray-900" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
