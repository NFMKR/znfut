/**
 * 动态内容翻译辅助
 * translations 字段结构: { "en": { "title": "...", "subtitle": "..." }, "ja": { ... } }
 * 中文(lang=zh)直接返回原内容；其他语言用翻译覆盖，无翻译则回退原值
 */
export function applyTranslation(item, lang) {
  if (!item || !lang || lang === 'zh') {
    if (item && 'translations' in item) {
      const { translations, ...rest } = item;
      return rest;
    }
    return item;
  }

  let translations = {};
  try {
    translations = item.translations ? JSON.parse(item.translations) : {};
  } catch {
    translations = {};
  }
  const langTrans = translations[lang] || {};
  const { translations: _omit, ...result } = item;
  for (const [key, value] of Object.entries(langTrans)) {
    if (value) result[key] = value;
  }
  return result;
}

export function applyTranslations(items, lang) {
  if (!Array.isArray(items)) return applyTranslation(items, lang);
  return items.map((item) => applyTranslation(item, lang));
}
