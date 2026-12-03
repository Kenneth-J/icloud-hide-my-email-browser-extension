export const languages = [
  { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
  { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
  { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
] as const;

export type LanguageCode = (typeof languages)[number]['code'];

const languageCodes = new Set<string>(
  languages.map((language) => language.code)
);

export const isLanguageCode = (value: unknown): value is LanguageCode =>
  typeof value === 'string' && languageCodes.has(value);

const isTraditionalChineseLocale = (normalized: string): boolean =>
  normalized.startsWith('zh-hant') ||
  normalized.startsWith('zh-tw') ||
  normalized.startsWith('zh-hk') ||
  normalized.startsWith('zh-mo');

export const getBrowserFallbackLanguage = (): LanguageCode => {
  if (typeof navigator === 'undefined') {
    return 'en-US';
  }

  const candidates = [...(navigator.languages || []), navigator.language || ''];

  for (const candidate of candidates) {
    const normalized = candidate.toLowerCase().replace(/_/g, '-');
    if (isTraditionalChineseLocale(normalized)) {
      return 'zh-TW';
    }
    if (normalized === 'zh' || normalized.startsWith('zh-')) {
      return 'zh-CN';
    }
    if (normalized === 'ja' || normalized.startsWith('ja-')) {
      return 'ja';
    }
    if (normalized === 'ko' || normalized.startsWith('ko-')) {
      return 'ko';
    }
    if (normalized === 'de' || normalized.startsWith('de-')) {
      return 'de';
    }
    if (normalized === 'fr' || normalized.startsWith('fr-')) {
      return 'fr';
    }
    if (normalized === 'es' || normalized.startsWith('es-')) {
      return 'es';
    }
    if (normalized === 'en' || normalized.startsWith('en-')) {
      return 'en-US';
    }
  }

  return 'en-US';
};

export const resolveLanguage = (value: unknown): LanguageCode =>
  isLanguageCode(value) ? value : getBrowserFallbackLanguage();
