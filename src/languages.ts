export const languages = [
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
  { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
] as const;

export type LanguageCode = (typeof languages)[number]['code'];

const languageCodes = new Set<string>(
  languages.map((language) => language.code)
);

export const isLanguageCode = (value: unknown): value is LanguageCode =>
  typeof value === 'string' && languageCodes.has(value);

export const resolveLanguage = (value: unknown): LanguageCode =>
  isLanguageCode(value) ? value : getBrowserFallbackLanguage();

export const getBrowserFallbackLanguage = (): LanguageCode => {
  if (typeof navigator === 'undefined') {
    return 'en-US';
  }

  const candidates = [...(navigator.languages || []), navigator.language || ''];

  for (const candidate of candidates) {
    const normalized = candidate.toLowerCase();
    if (normalized.startsWith('de')) {
      return 'de';
    }
    if (normalized.startsWith('zh')) {
      return 'zh-CN';
    }
    if (normalized.startsWith('en')) {
      return 'en-US';
    }
  }

  return 'en-US';
};
