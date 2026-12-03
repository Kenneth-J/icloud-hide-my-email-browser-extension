import { LanguageCode } from './languages';

export type RuntimeMessages = {
  signedOutCta: string;
  loadingCopy: string;
  signedInCta: string;
  notificationTitle: string;
  notificationMessage: string;
  clickToFillPrefix: string;
};

export const RUNTIME_MESSAGES: Record<LanguageCode, RuntimeMessages> = {
  de: {
    signedOutCta: 'Bitte melde dich zuerst bei deinem iCloud-Account an',
    loadingCopy: 'Hide My Email — wird erstellt…',
    signedInCta: 'Hide-My-Email-Adresse erstellen und einfügen',
    notificationTitle: 'iCloud Hide My Email Erweiterung',
    notificationMessage:
      'Die iCloud Hide My Email Erweiterung ist einsatzbereit!',
    clickToFillPrefix: 'Zum Ausfüllen klicken: ',
  },
  'en-US': {
    signedOutCta: 'Please sign in to your iCloud account first',
    loadingCopy: 'Hide My Email — generating…',
    signedInCta: 'Generate and fill a Hide My Email address',
    notificationTitle: 'iCloud Hide My Email Extension',
    notificationMessage: 'iCloud Hide My Email extension is ready to use!',
    clickToFillPrefix: 'Click to autofill: ',
  },
  'zh-CN': {
    signedOutCta: '请先登录您的 iCloud 账号',
    loadingCopy: '隐藏我的邮箱 — 等待生成中...',
    signedInCta: '在此处生成并填入“隐藏我的邮箱”地址',
    notificationTitle: 'iCloud 隐藏我的邮箱扩展',
    notificationMessage: 'iCloud 隐藏我的邮箱扩展现已准备就绪！',
    clickToFillPrefix: '点击填充: ',
  },
};
